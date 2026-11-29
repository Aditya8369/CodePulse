import { Module } from '@nestjs/common';
import { ZkpVerifierService } from './zkp-verifier.service';
import { HomomorphicTelemetryService } from './homomorphic-telemetry.service';
import { ZkSnarkVerifierService } from './zk-snark-verifier.service';
import { CryptoController } from './crypto.controller';
import { PostQuantumService } from './post-quantum.service';
import { CryptoMpcVaultService } from './mpc-vault.service';
import { ZkDeveloperCredentialsService } from './zk-developer-credentials.service';
import { ZkCredentialsController } from './zk-credentials.controller';

@Module({
  controllers: [CryptoController, ZkCredentialsController],
  providers: [
    ZkpVerifierService,
    HomomorphicTelemetryService,
    ZkSnarkVerifierService,
    PostQuantumService,
    CryptoMpcVaultService,
    ZkDeveloperCredentialsService,
  ],
  exports: [
    ZkpVerifierService,
    HomomorphicTelemetryService,
    ZkSnarkVerifierService,
    PostQuantumService,
    CryptoMpcVaultService,
    ZkDeveloperCredentialsService,
  ],
})
export class CryptoModule {}
