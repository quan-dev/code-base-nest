import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { TypeOrmHealthIndicator } from '@nestjs/terminus';

import { BaseHttpException } from '@/exceptions/base-http.exception';
import { ERROR_CODES } from '@/shared/definitions/constants/shared.const';
import { EHealthStatus } from '@/shared/definitions/enums/shared.enum';

import { HealthDto, HealthResponseDto } from './dtos/health.dto';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private repository: TypeOrmHealthIndicator) {}

  async healthCheck(): Promise<HealthResponseDto> {
    const postgres = await this.postgresHealthCheck();

    const overallStatus =
      postgres.status === EHealthStatus.Up
        ? EHealthStatus.Up
        : EHealthStatus.Down;

    if (overallStatus === EHealthStatus.Down) {
      const failedServices = [];
      if (postgres.status === EHealthStatus.Down)
        failedServices.push('postgres');

      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: null,
          message: `Health check failed for services: ${failedServices.join(', ')}`,
        },
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }

    return new HealthResponseDto(postgres, overallStatus, new Date());
  }

  private async postgresHealthCheck(): Promise<HealthDto> {
    try {
      await this.repository.pingCheck(process.env.DATABASE_NAME || 'codebase');
      return new HealthDto(
        EHealthStatus.Up,
        'Postgres connection successful',
        new Date(),
      );
    } catch (error) {
      this.logger.error(error);
      return new HealthDto(
        EHealthStatus.Down,
        'Postgres connection failed',
        new Date(),
      );
    }
  }
}
