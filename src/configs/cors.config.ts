import { INestApplication } from '@nestjs/common';

export const initCors = (app: INestApplication) => {
  app.enableCors({
    allowedHeaders: [
      'Authorization',
      'Content-Type',
      'Accept',
      'Origin',
      'X-Requested-With',
    ],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    origin: [
      process.env.ORIGIN_BASE_URL || 'http://localhost:3000',
      'http://localhost:3000',
      'http://localhost:8080',
    ],
  });
};
