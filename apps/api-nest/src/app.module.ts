import { Module } from '@nestjs/common';
import { FilesController } from './files/files.controller';
import { FilesService } from './files/files.service';
import { HealthController } from './health/health.controller';
import { HealthService } from './health/health.service';

@Module({
  controllers: [FilesController, HealthController],
  providers: [FilesService, HealthService]
})
export class AppModule {}
