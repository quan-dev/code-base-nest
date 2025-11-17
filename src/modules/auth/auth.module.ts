import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { jwtConfig } from '@/configs/jwt.config';
import { UserModule } from '@/modules/users/user.module';

import { JwtStrategy } from './strategies/jwt.strategy';
import { LocalStrategy } from './strategies/local.strategy';
import { AuthController } from './v1/auth.controller';
import { AuthService } from './v1/auth.service';

@Module({
  controllers: [AuthController],
  imports: [UserModule, PassportModule, JwtModule.register(jwtConfig)],
  providers: [AuthService, LocalStrategy, JwtStrategy],
})
export class AuthModule {}
