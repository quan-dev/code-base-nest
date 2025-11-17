import { LoggerModuleAsyncParams } from 'nestjs-pino';
import * as path from 'path';
import pino from 'pino';

import { NODE_ENVS } from '@/shared/definitions/constants/shared.const';

const logDir = path.join(process.cwd(), 'logs');

export const loggerConfig: LoggerModuleAsyncParams = {
  useFactory: () => ({
    pinoHttp: {
      level: process.env.NODE_ENV === NODE_ENVS.PRODUCTION ? 'info' : 'debug',
      timestamp: pino.stdTimeFunctions.isoTime,

      transport: {
        targets: [
          {
            level: 'debug',
            options: {
              colorize: true,
              ignore: 'pid,hostname',
              translateTime: 'yyyy-mm-dd HH:MM:ss',
            },
            target: 'pino-pretty',
          },
          {
            level: 'info',
            options: {
              destination: path.join(logDir, 'combined.log'),
              mkdir: true,
            },
            target: 'pino/file',
          },
          {
            level: 'error',
            options: {
              destination: path.join(logDir, 'error.log'),
              mkdir: true,
            },
            target: 'pino/file',
          },
        ],
      },
    },
  }),
};
