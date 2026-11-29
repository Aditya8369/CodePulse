import { Module } from '@nestjs/common';
import { OpaService } from './opa.service';
import { TyposquatScannerService } from './typosquat-scanner.service';
import { PasteVelocityAnalyzerService } from './paste-velocity-analyzer.service';
import { AntiCheatTelemetryService } from './anti-cheat-telemetry.service';
import { EbpfSidecarService } from './ebpf-sidecar.service';
import { IsolationForestDetectorService } from './isolation-forest-detector.service';
import { AstMutationVelocityService } from './ast-mutation-velocity.service';
import { AntiCheatBiometricsController } from './anti-cheat-biometrics.controller';

@Module({
  controllers: [AntiCheatBiometricsController],
  providers: [
    OpaService,
    TyposquatScannerService,
    PasteVelocityAnalyzerService,
    AntiCheatTelemetryService,
    EbpfSidecarService,
    IsolationForestDetectorService,
    AstMutationVelocityService,
  ],
  exports: [
    OpaService,
    TyposquatScannerService,
    PasteVelocityAnalyzerService,
    AntiCheatTelemetryService,
    EbpfSidecarService,
    IsolationForestDetectorService,
    AstMutationVelocityService,
  ],
})
export class SecModule {}
