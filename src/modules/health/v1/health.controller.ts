import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { HealthCheck } from '@nestjs/terminus';

import { HEALTH_CHECK_API } from '@/shared/definitions/constants/route-apis.const';

import { HealthService } from './health.service';

@Controller({ version: '1' })
export class HealthController {
  constructor(private healthService: HealthService) {}

  @Get(HEALTH_CHECK_API)
  @HealthCheck()
  @HttpCode(HttpStatus.OK)
  async healthCheck() {
    const data = await this.healthService.healthCheck();
    return { data };
  }
}
