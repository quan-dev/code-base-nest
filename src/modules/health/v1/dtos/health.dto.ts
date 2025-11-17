import { EHealthStatus } from '@/shared/definitions/enums/shared.enum';

export class HealthDto {
  message: string;
  status: EHealthStatus;
  timestamp: string;

  constructor(status: EHealthStatus, message: string, timestamp: Date) {
    this.status = status;
    this.message = message;
    this.timestamp = timestamp.toISOString();
  }
}

export class HealthResponseDto {
  overallStatus: EHealthStatus;
  postgres: HealthDto;
  timestamp: string;

  constructor(
    postgres: HealthDto,
    overallStatus: EHealthStatus,
    timestamp: Date,
  ) {
    this.postgres = postgres;
    this.overallStatus = overallStatus;
    this.timestamp = timestamp.toISOString();
  }
}
