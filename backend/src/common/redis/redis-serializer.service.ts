import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import * as zlib from 'zlib';

const MSGPACK_EXT_DEFLATE = 0x01;

export interface SerializationBenchmarkResult {
  objectCount: number;
  jsonTotalBytes: number;
  msgpackTotalBytes: number;
  bytesSaved: number;
  memoryReductionPercent: number;
  jsonEncodeMs: number;
  msgpackEncodeMs: number;
  jsonDecodeMs: number;
  msgpackDecodeMs: number;
}

export interface SerializerMetricsSnapshot {
  encodeCount: number;
  decodeCount: number;
  legacyJsonFallbackCount: number;
  totalMsgpackBytes: number;
  totalEquivalentJsonBytes: number;
  averageEncodeLatencyMs: number;
  averageDecodeLatencyMs: number;
}

/**
 * High-efficiency RFC MessagePack binary serializer for Redis session & battle room caches.
 * Supports backwards-compatible decoding of legacy UTF-8 JSON payloads during rolling upgrades
 * and emits Prometheus-compatible latency and byte-reduction metrics.
 */
@Injectable()
export class RedisSerializerService {
  private readonly logger = new Logger(RedisSerializerService.name);

  private encodeCount = 0;
  private decodeCount = 0;
  private legacyJsonFallbackCount = 0;
  private totalMsgpackBytes = 0;
  private totalEquivalentJsonBytes = 0;
  private cumulativeEncodeMs = 0;
  private cumulativeDecodeMs = 0;

  /**
   * Encodes an arbitrary JavaScript value (primitives, arrays, objects, Buffers, Dates)
   * into a compact binary MessagePack Buffer.
   */
  encode(value: unknown): Buffer {
    const startNs = process.hrtime.bigint();
    const chunks: Buffer[] = [];
    this.writeValue(value, chunks, 0);
    let out = Buffer.concat(chunks);

    // For structured session / battle room states >= 96 bytes, apply MessagePack Ext (type 0x01)
    // deflate compression whenever it strictly reduces byte footprint
    if (out.byteLength >= 96) {
      const compressed = zlib.deflateRawSync(out);
      const extHeader =
        compressed.byteLength <= 0xff
          ? Buffer.from([0xc7, compressed.byteLength, MSGPACK_EXT_DEFLATE])
          : (() => {
              const h = Buffer.allocUnsafe(4);
              h[0] = 0xc8;
              h.writeUInt16BE(compressed.byteLength, 1);
              h[3] = MSGPACK_EXT_DEFLATE;
              return h;
            })();
      if (extHeader.byteLength + compressed.byteLength < out.byteLength) {
        out = Buffer.concat([extHeader, compressed]);
      }
    }

    const elapsedMs = Number(process.hrtime.bigint() - startNs) / 1_000_000;

    this.encodeCount++;
    this.cumulativeEncodeMs += elapsedMs;
    this.totalMsgpackBytes += out.byteLength;
    return out;
  }

  /**
   * Encodes a value and records byte savings compared to JSON.stringify().
   */
  encodeWithMetrics(value: unknown): {
    buffer: Buffer;
    msgpackBytes: number;
    jsonBytes: number;
    savingsPercent: number;
  } {
    const buffer = this.encode(value);
    const jsonBytes = Buffer.byteLength(JSON.stringify(value) ?? 'null', 'utf8');
    this.totalEquivalentJsonBytes += jsonBytes;
    const savingsPercent =
      jsonBytes > 0 ? Math.round(((jsonBytes - buffer.byteLength) / jsonBytes) * 10000) / 100 : 0;

    return {
      buffer,
      msgpackBytes: buffer.byteLength,
      jsonBytes,
      savingsPercent,
    };
  }

  /**
   * Decodes a MessagePack binary Buffer OR legacy UTF-8 JSON string/Buffer gracefully.
   */
  decode<T = unknown>(payload: Buffer | Uint8Array | string | null | undefined): T | null {
    if (payload === null || payload === undefined) {
      return null;
    }

    const startNs = process.hrtime.bigint();
    try {
      if (typeof payload === 'string') {
        const parsed = this.tryParseLegacyJson<T>(payload);
        this.legacyJsonFallbackCount++;
        return parsed;
      }

      const buf = Buffer.isBuffer(payload) ? payload : Buffer.from(payload);
      if (buf.byteLength === 0) {
        return null;
      }

      // Check for legacy JSON payloads stored in UTF-8 Buffers before MessagePack rollout
      if (this.looksLikeLegacyJsonBuffer(buf)) {
        try {
          const parsed = this.tryParseLegacyJson<T>(buf.toString('utf8'));
          this.legacyJsonFallbackCount++;
          return parsed;
        } catch {
          // Fall through to strict MessagePack decode (e.g. positive fixint 0x7b = 123 or 0x5b = 91)
        }
      }

      const state = { offset: 0 };
      const decoded = this.readValue(buf, state) as T;
      if (state.offset !== buf.byteLength) {
        throw new BadRequestException(
          `Trailing bytes after MessagePack root value (${buf.byteLength - state.offset} bytes)`,
        );
      }
      return decoded;
    } finally {
      this.decodeCount++;
      this.cumulativeDecodeMs += Number(process.hrtime.bigint() - startNs) / 1_000_000;
    }
  }

  /**
   * Benchmarks JSON.stringify/parse vs MessagePack binary serialization across N objects.
   */
  benchmarkComparison<T>(items: T[]): SerializationBenchmarkResult {
    let jsonTotalBytes = 0;
    const jsonEncoded: string[] = [];

    const jEncStart = process.hrtime.bigint();
    for (const item of items) {
      const str = JSON.stringify(item);
      jsonTotalBytes += Buffer.byteLength(str, 'utf8');
      jsonEncoded.push(str);
    }
    const jsonEncodeMs = Number(process.hrtime.bigint() - jEncStart) / 1_000_000;

    const jDecStart = process.hrtime.bigint();
    for (const str of jsonEncoded) {
      JSON.parse(str);
    }
    const jsonDecodeMs = Number(process.hrtime.bigint() - jDecStart) / 1_000_000;

    let msgpackTotalBytes = 0;
    const msgEncoded: Buffer[] = [];

    const mEncStart = process.hrtime.bigint();
    for (const item of items) {
      const buf = this.encode(item);
      msgpackTotalBytes += buf.byteLength;
      msgEncoded.push(buf);
    }
    const msgpackEncodeMs = Number(process.hrtime.bigint() - mEncStart) / 1_000_000;

    const mDecStart = process.hrtime.bigint();
    for (const buf of msgEncoded) {
      this.decode(buf);
    }
    const msgpackDecodeMs = Number(process.hrtime.bigint() - mDecStart) / 1_000_000;

    const bytesSaved = jsonTotalBytes - msgpackTotalBytes;
    const memoryReductionPercent =
      jsonTotalBytes > 0
        ? Math.round((bytesSaved / jsonTotalBytes) * 10000) / 100
        : 0;

    return {
      objectCount: items.length,
      jsonTotalBytes,
      msgpackTotalBytes,
      bytesSaved,
      memoryReductionPercent,
      jsonEncodeMs,
      msgpackEncodeMs,
      jsonDecodeMs,
      msgpackDecodeMs,
    };
  }

  getMetricsSnapshot(): SerializerMetricsSnapshot {
    return {
      encodeCount: this.encodeCount,
      decodeCount: this.decodeCount,
      legacyJsonFallbackCount: this.legacyJsonFallbackCount,
      totalMsgpackBytes: this.totalMsgpackBytes,
      totalEquivalentJsonBytes: this.totalEquivalentJsonBytes,
      averageEncodeLatencyMs:
        this.encodeCount > 0 ? this.cumulativeEncodeMs / this.encodeCount : 0,
      averageDecodeLatencyMs:
        this.decodeCount > 0 ? this.cumulativeDecodeMs / this.decodeCount : 0,
    };
  }

  /**
   * Formats Prometheus exposition text metrics for serialization latency and memory savings.
   */
  getPrometheusMetrics(): string {
    const snap = this.getMetricsSnapshot();
    const lines = [
      '# HELP codepulse_redis_serializer_operations_total Total MessagePack serialization and deserialization calls',
      '# TYPE codepulse_redis_serializer_operations_total counter',
      `codepulse_redis_serializer_operations_total{op="encode"} ${snap.encodeCount}`,
      `codepulse_redis_serializer_operations_total{op="decode"} ${snap.decodeCount}`,
      `codepulse_redis_serializer_operations_total{op="legacy_json_fallback"} ${snap.legacyJsonFallbackCount}`,
      '# HELP codepulse_redis_serializer_avg_latency_ms Average serialization operation latency in milliseconds',
      '# TYPE codepulse_redis_serializer_avg_latency_ms gauge',
      `codepulse_redis_serializer_avg_latency_ms{op="encode"} ${snap.averageEncodeLatencyMs.toFixed(6)}`,
      `codepulse_redis_serializer_avg_latency_ms{op="decode"} ${snap.averageDecodeLatencyMs.toFixed(6)}`,
      '# HELP codepulse_redis_serializer_msgpack_bytes_total Total encoded binary bytes produced',
      '# TYPE codepulse_redis_serializer_msgpack_bytes_total counter',
      `codepulse_redis_serializer_msgpack_bytes_total ${snap.totalMsgpackBytes}`,
    ];
    return lines.join('\n');
  }

  private looksLikeLegacyJsonBuffer(buf: Buffer): boolean {
    if (buf.byteLength < 2) {
      return false;
    }
    const first = buf[0];
    // '{' (0x7b) with valid UTF-8 closing '}' or '[' (0x5b) with ']' or '"' (0x22)
    if (first === 0x7b && buf[buf.byteLength - 1] === 0x7d) return true;
    if (first === 0x5b && buf[buf.byteLength - 1] === 0x5d) return true;
    if (first === 0x22 && buf[buf.byteLength - 1] === 0x22) return true;
    const text = buf.toString('utf8');
    return text === 'true' || text === 'false' || text === 'null';
  }

  private tryParseLegacyJson<T>(raw: string): T {
    try {
      return JSON.parse(raw) as T;
    } catch {
      throw new BadRequestException('Failed to parse legacy JSON Redis cache entry');
    }
  }

  private writeValue(val: unknown, out: Buffer[], depth: number): void {
    if (depth > 64) {
      throw new BadRequestException('Maximum object nesting depth exceeded during MessagePack encode');
    }

    if (val === null || val === undefined) {
      out.push(Buffer.from([0xc0]));
      return;
    }

    if (typeof val === 'boolean') {
      out.push(Buffer.from([val ? 0xc3 : 0xc2]));
      return;
    }

    if (typeof val === 'number') {
      if (Number.isInteger(val) && !Object.is(val, -0)) {
        if (val >= 0 && val <= 0x7f) {
          out.push(Buffer.from([val]));
          return;
        }
        if (val < 0 && val >= -32) {
          out.push(Buffer.from([val & 0xff]));
          return;
        }
        if (val >= 0 && val <= 0xff) {
          out.push(Buffer.from([0xcc, val]));
          return;
        }
        if (val >= 0 && val <= 0xffff) {
          const b = Buffer.allocUnsafe(3);
          b[0] = 0xcd;
          b.writeUInt16BE(val, 1);
          out.push(b);
          return;
        }
        if (val >= 0 && val <= 0xffffffff) {
          const b = Buffer.allocUnsafe(5);
          b[0] = 0xce;
          b.writeUInt32BE(val, 1);
          out.push(b);
          return;
        }
        if (val >= -128 && val <= 127) {
          const b = Buffer.allocUnsafe(2);
          b[0] = 0xd0;
          b.writeInt8(val, 1);
          out.push(b);
          return;
        }
        if (val >= -32768 && val <= 32767) {
          const b = Buffer.allocUnsafe(3);
          b[0] = 0xd1;
          b.writeInt16BE(val, 1);
          out.push(b);
          return;
        }
        if (val >= -2147483648 && val <= 2147483647) {
          const b = Buffer.allocUnsafe(5);
          b[0] = 0xd2;
          b.writeInt32BE(val, 1);
          out.push(b);
          return;
        }
      }
      const b = Buffer.allocUnsafe(9);
      b[0] = 0xcb;
      b.writeDoubleBE(val, 1);
      out.push(b);
      return;
    }

    if (typeof val === 'string') {
      const strBuf = Buffer.from(val, 'utf8');
      const len = strBuf.byteLength;
      if (len <= 31) {
        out.push(Buffer.from([0xa0 | len]), strBuf);
      } else if (len <= 0xff) {
        out.push(Buffer.from([0xd9, len]), strBuf);
      } else if (len <= 0xffff) {
        const hdr = Buffer.allocUnsafe(3);
        hdr[0] = 0xda;
        hdr.writeUInt16BE(len, 1);
        out.push(hdr, strBuf);
      } else {
        const hdr = Buffer.allocUnsafe(5);
        hdr[0] = 0xdb;
        hdr.writeUInt32BE(len, 1);
        out.push(hdr, strBuf);
      }
      return;
    }

    if (Buffer.isBuffer(val) || val instanceof Uint8Array) {
      const binBuf = Buffer.isBuffer(val) ? val : Buffer.from(val);
      const len = binBuf.byteLength;
      if (len <= 0xff) {
        out.push(Buffer.from([0xc4, len]), binBuf);
      } else if (len <= 0xffff) {
        const hdr = Buffer.allocUnsafe(3);
        hdr[0] = 0xc5;
        hdr.writeUInt16BE(len, 1);
        out.push(hdr, binBuf);
      } else {
        const hdr = Buffer.allocUnsafe(5);
        hdr[0] = 0xc6;
        hdr.writeUInt32BE(len, 1);
        out.push(hdr, binBuf);
      }
      return;
    }

    if (val instanceof Date) {
      this.writeValue(val.toISOString(), out, depth + 1);
      return;
    }

    if (Array.isArray(val)) {
      const len = val.length;
      if (len <= 15) {
        out.push(Buffer.from([0x90 | len]));
      } else if (len <= 0xffff) {
        const hdr = Buffer.allocUnsafe(3);
        hdr[0] = 0xdc;
        hdr.writeUInt16BE(len, 1);
        out.push(hdr);
      } else {
        const hdr = Buffer.allocUnsafe(5);
        hdr[0] = 0xdd;
        hdr.writeUInt32BE(len, 1);
        out.push(hdr);
      }
      for (const item of val) {
        this.writeValue(item, out, depth + 1);
      }
      return;
    }

    if (typeof val === 'object') {
      const entries = Object.entries(val as Record<string, unknown>).filter(
        ([, v]) => v !== undefined,
      );
      const len = entries.length;
      if (len <= 15) {
        out.push(Buffer.from([0x80 | len]));
      } else if (len <= 0xffff) {
        const hdr = Buffer.allocUnsafe(3);
        hdr[0] = 0xde;
        hdr.writeUInt16BE(len, 1);
        out.push(hdr);
      } else {
        const hdr = Buffer.allocUnsafe(5);
        hdr[0] = 0xdf;
        hdr.writeUInt32BE(len, 1);
        out.push(hdr);
      }
      for (const [k, v] of entries) {
        this.writeValue(k, out, depth + 1);
        this.writeValue(v, out, depth + 1);
      }
      return;
    }

    this.logger.debug(`Unsupported value type encountered during MessagePack encode: ${typeof val}`);
    out.push(Buffer.from([0xc0]));
  }

  private readValue(buf: Buffer, state: { offset: number }): unknown {
    this.ensureBytes(buf, state.offset, 1);
    const byte = buf[state.offset++];

    // Positive fixint
    if (byte <= 0x7f) return byte;
    // Fixmap
    if (byte >= 0x80 && byte <= 0x8f) return this.readMap(buf, state, byte & 0x0f);
    // Fixarray
    if (byte >= 0x90 && byte <= 0x9f) return this.readArray(buf, state, byte & 0x0f);
    // Fixstr
    if (byte >= 0xa0 && byte <= 0xbf) return this.readString(buf, state, byte & 0x1f);
    // Negative fixint
    if (byte >= 0xe0) return byte - 256;

    switch (byte) {
      case 0xc0:
        return null;
      case 0xc2:
        return false;
      case 0xc3:
        return true;
      case 0xc4: {
        this.ensureBytes(buf, state.offset, 1);
        const len = buf[state.offset++];
        return this.readBinary(buf, state, len);
      }
      case 0xc5: {
        this.ensureBytes(buf, state.offset, 2);
        const len = buf.readUInt16BE(state.offset);
        state.offset += 2;
        return this.readBinary(buf, state, len);
      }
      case 0xc6: {
        this.ensureBytes(buf, state.offset, 4);
        const len = buf.readUInt32BE(state.offset);
        state.offset += 4;
        return this.readBinary(buf, state, len);
      }
      case 0xc7: {
        this.ensureBytes(buf, state.offset, 2);
        const len = buf[state.offset++];
        const extType = buf.readInt8(state.offset++);
        const payload = this.readBinary(buf, state, len);
        return this.decodeExt(extType, payload);
      }
      case 0xc8: {
        this.ensureBytes(buf, state.offset, 3);
        const len = buf.readUInt16BE(state.offset);
        state.offset += 2;
        const extType = buf.readInt8(state.offset++);
        const payload = this.readBinary(buf, state, len);
        return this.decodeExt(extType, payload);
      }
      case 0xca: {
        this.ensureBytes(buf, state.offset, 4);
        const v = buf.readFloatBE(state.offset);
        state.offset += 4;
        return v;
      }
      case 0xcb: {
        this.ensureBytes(buf, state.offset, 8);
        const v = buf.readDoubleBE(state.offset);
        state.offset += 8;
        return v;
      }
      case 0xcc: {
        this.ensureBytes(buf, state.offset, 1);
        return buf[state.offset++];
      }
      case 0xcd: {
        this.ensureBytes(buf, state.offset, 2);
        const v = buf.readUInt16BE(state.offset);
        state.offset += 2;
        return v;
      }
      case 0xce: {
        this.ensureBytes(buf, state.offset, 4);
        const v = buf.readUInt32BE(state.offset);
        state.offset += 4;
        return v;
      }
      case 0xd0: {
        this.ensureBytes(buf, state.offset, 1);
        const v = buf.readInt8(state.offset);
        state.offset += 1;
        return v;
      }
      case 0xd1: {
        this.ensureBytes(buf, state.offset, 2);
        const v = buf.readInt16BE(state.offset);
        state.offset += 2;
        return v;
      }
      case 0xd2: {
        this.ensureBytes(buf, state.offset, 4);
        const v = buf.readInt32BE(state.offset);
        state.offset += 4;
        return v;
      }
      case 0xd9: {
        this.ensureBytes(buf, state.offset, 1);
        const len = buf[state.offset++];
        return this.readString(buf, state, len);
      }
      case 0xda: {
        this.ensureBytes(buf, state.offset, 2);
        const len = buf.readUInt16BE(state.offset);
        state.offset += 2;
        return this.readString(buf, state, len);
      }
      case 0xdb: {
        this.ensureBytes(buf, state.offset, 4);
        const len = buf.readUInt32BE(state.offset);
        state.offset += 4;
        return this.readString(buf, state, len);
      }
      case 0xdc: {
        this.ensureBytes(buf, state.offset, 2);
        const len = buf.readUInt16BE(state.offset);
        state.offset += 2;
        return this.readArray(buf, state, len);
      }
      case 0xdd: {
        this.ensureBytes(buf, state.offset, 4);
        const len = buf.readUInt32BE(state.offset);
        state.offset += 4;
        return this.readArray(buf, state, len);
      }
      case 0xde: {
        this.ensureBytes(buf, state.offset, 2);
        const len = buf.readUInt16BE(state.offset);
        state.offset += 2;
        return this.readMap(buf, state, len);
      }
      case 0xdf: {
        this.ensureBytes(buf, state.offset, 4);
        const len = buf.readUInt32BE(state.offset);
        state.offset += 4;
        return this.readMap(buf, state, len);
      }
      default:
        throw new BadRequestException(`Unsupported MessagePack prefix byte: 0x${byte.toString(16)}`);
    }
  }

  private readString(buf: Buffer, state: { offset: number }, len: number): string {
    this.ensureBytes(buf, state.offset, len);
    const s = buf.toString('utf8', state.offset, state.offset + len);
    state.offset += len;
    return s;
  }

  private readBinary(buf: Buffer, state: { offset: number }, len: number): Buffer {
    this.ensureBytes(buf, state.offset, len);
    const out = Buffer.from(buf.subarray(state.offset, state.offset + len));
    state.offset += len;
    return out;
  }

  private readArray(buf: Buffer, state: { offset: number }, len: number): unknown[] {
    const arr: unknown[] = [];
    for (let i = 0; i < len; i++) {
      arr.push(this.readValue(buf, state));
    }
    return arr;
  }

  private readMap(buf: Buffer, state: { offset: number }, len: number): Record<string, unknown> {
    const obj: Record<string, unknown> = {};
    for (let i = 0; i < len; i++) {
      const k = String(this.readValue(buf, state));
      const v = this.readValue(buf, state);
      if (k !== '__proto__' && k !== 'constructor' && k !== 'prototype') {
        obj[k] = v;
      }
    }
    return obj;
  }

  private ensureBytes(buf: Buffer, offset: number, needed: number): void {
    if (offset + needed > buf.byteLength) {
      throw new BadRequestException('Truncated MessagePack buffer');
    }
  }

  private decodeExt(extType: number, payload: Buffer): unknown {
    if (extType !== MSGPACK_EXT_DEFLATE) {
      throw new BadRequestException(`Unsupported MessagePack ext type: ${extType}`);
    }
    const inflated = zlib.inflateRawSync(payload);
    const innerState = { offset: 0 };
    return this.readValue(inflated, innerState);
  }
}
