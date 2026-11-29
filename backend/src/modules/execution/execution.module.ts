import { Module } from '@nestjs/common';
import { SandboxIsolationService } from './sandbox-isolation.service';
import { WasmRuntimeService } from './wasm-runtime.service';
import { WasmRunnerService } from './wasm-runner.service';
import { JailerService } from './jailer.service';
import { ExecutionController } from './execution.controller';
import { SandboxIpcController } from './sandbox-ipc.controller';
import { LlvmJitService } from './llvm-jit.service';
import { ZeroCopyIpcService } from '../../common/concurrency/zero-copy-ipc.service';
import { GrpcExecutionClient } from './grpc-execution.client';
import { MicroVmPoolService } from './microvm-pool.service';
import { EbpfRuntimeSentinelService } from './ebpf-runtime-sentinel.service';
import { MultiplexedGrpcStreamService } from './multiplexed-grpc-stream.service';
import { MicroVmExecutionController } from './microvm-execution.controller';

@Module({
  controllers: [ExecutionController, SandboxIpcController, MicroVmExecutionController],
  providers: [
    SandboxIsolationService,
    WasmRuntimeService,
    WasmRunnerService,
    JailerService,
    ZeroCopyIpcService,
    LlvmJitService,
    GrpcExecutionClient,
    MicroVmPoolService,
    EbpfRuntimeSentinelService,
    MultiplexedGrpcStreamService,
  ],
  exports: [
    SandboxIsolationService,
    WasmRuntimeService,
    WasmRunnerService,
    JailerService,
    ZeroCopyIpcService,
    LlvmJitService,
    GrpcExecutionClient,
    MicroVmPoolService,
    EbpfRuntimeSentinelService,
    MultiplexedGrpcStreamService,
  ],
})
export class ExecutionModule {}

