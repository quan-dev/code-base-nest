import { HttpStatus, Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Response } from 'express';

import { BaseHttpException } from '@/exceptions/base-http.exception';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { UserService } from '@/modules/users/v1/user.service';
import {
  COOKIE_KEYS,
  ERROR_CODES,
  NODE_ENVS,
} from '@/shared/definitions/constants/shared.const';

import { RegisterRequestDto } from './dtos/register.dto';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  createUser(payload: RegisterRequestDto) {
    return this.userService.createUser(payload);
  }

  async getUserProfile(userId: string) {
    const user = await this.userService.findUserById(userId);
    if (!user)
      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: null,
          message: 'Account does not exist',
        },
        HttpStatus.NOT_FOUND,
      );

    return user;
  }

  login(user: UserEntity, response: Response) {
    const jwtData = {
      userId: user.id,
    };

    const refreshToken = this.jwtService.sign(jwtData, {
      expiresIn: process.env.JWT_REFRESH_EXPIRE || '10d',
    });
    response.cookie(COOKIE_KEYS.REFRESH_TOKEN, refreshToken, {
      httpOnly: true,
      maxAge: 10 * 24 * 60 * 60 * 1000,
      sameSite: 'lax',
      secure: process.env.NODE_ENV !== NODE_ENVS.DEVELOP,
    });

    return {
      accessToken: this.jwtService.sign(jwtData),
    };
  }

  async refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify(refreshToken);
      const user = await this.userService.findUserById(payload.userId);
      if (!user)
        throw new BaseHttpException(
          {
            code: ERROR_CODES.ERR_500,
            data: null,
            message: 'User not found',
          },
          HttpStatus.UNAUTHORIZED,
        );

      const jwtData = {
        userId: user.id,
      };
      return {
        accessToken: this.jwtService.sign(jwtData),
      };
    } catch (error) {
      this.logger.error(error);
      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: null,
          message: 'Invalid refresh token',
        },
        HttpStatus.UNAUTHORIZED,
      );
    }
  }
}
