import { Module } from '@nestjs/common';
import { TerminusModule, TypeOrmHealthIndicator } from '@nestjs/terminus';

import { HealthController } from './v1/health.controller';
import { HealthService } from './v1/health.service';

@Module({
  controllers: [HealthController],
  imports: [TerminusModule],
  providers: [HealthService, TypeOrmHealthIndicator],
})
export class HealthModule {}
