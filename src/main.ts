import 'dotenv/config';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import * as cookieParser from 'cookie-parser';
import { Logger } from 'nestjs-pino';

import { AppModule } from './app.module';
import { initCors } from './configs/cors.config';
import { initSwagger } from './configs/swagger.config';
import { SWAGGER_API } from './shared/definitions/constants/route-apis.const';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  const PORT = process.env.PORT || 8080;

  app.useLogger(app.get(Logger));
  app.use(cookieParser());
  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );

  app.enableVersioning({
    type: VersioningType.URI,
  });

  initCors(app);
  initSwagger(app);

  await app.listen(PORT, () => {
    console.info(`Application is running on: http://localhost:${PORT}`);
    console.info(
      `Swagger documentation available at: http://localhost:${PORT}/${SWAGGER_API}`,
    );
  });
}

bootstrap();
