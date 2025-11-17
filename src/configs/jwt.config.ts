import { JwtModuleOptions } from '@nestjs/jwt';

const jwtSecretKey = process.env.JWT_SECRET_KEY;

if (!jwtSecretKey || jwtSecretKey.length === 0)
  throw new Error(
    'JWT_SECRET_KEY is required and must not be empty. Please set it in your .env file.',
  );

export const jwtConfig: JwtModuleOptions = {
  secret: jwtSecretKey,

  signOptions: {
    expiresIn: process.env.JWT_EXPIRE || '1d',
  },
};
