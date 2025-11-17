import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { Request, Response } from 'express';

import { CurrentUser } from '@/decorators/current-user.decorator';
import { BaseHttpException } from '@/exceptions/base-http.exception';
import { JwtAuthGuard } from '@/guards/jwt-auth.guard';
import { LocalAuthGuard } from '@/guards/local-auth.guard';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { AUTH_API } from '@/shared/definitions/constants/route-apis.const';
import {
  COOKIE_KEYS,
  ERROR_CODES,
} from '@/shared/definitions/constants/shared.const';

import { AuthService } from './auth.service';
import { LoginRequestDto } from './dtos/login.dto';
import { ProfileResponseDto } from './dtos/profile.dto';
import { RegisterRequestDto } from './dtos/register.dto';

@Controller({ version: '1' })
export class AuthController {
  constructor(private authService: AuthService) {}

  @ApiBearerAuth()
  @Get(AUTH_API.PROFILE)
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  async getUserProfile(@CurrentUser() currentUser: UserEntity) {
    const user = await this.authService.getUserProfile(currentUser.id);
    const data = new ProfileResponseDto(user);
    return { data };
  }

  @ApiBody({ type: LoginRequestDto })
  @HttpCode(HttpStatus.OK)
  @Post(AUTH_API.LOGIN)
  @UseGuards(LocalAuthGuard)
  login(
    @Req() request: { user: UserEntity },
    @Res({ passthrough: true }) response: Response,
  ) {
    const data = this.authService.login(request.user, response);
    return { data };
  }

  @HttpCode(HttpStatus.OK)
  @Post(AUTH_API.REFRESH_TOKEN)
  async refreshToken(@Req() request: Request) {
    const refreshToken = request.cookies?.[COOKIE_KEYS.REFRESH_TOKEN];
    if (!refreshToken)
      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: null,
          message: 'Refresh token not found',
        },
        HttpStatus.UNAUTHORIZED,
      );

    const data = await this.authService.refreshToken(refreshToken);
    return { data };
  }

  @HttpCode(HttpStatus.CREATED)
  @Post(AUTH_API.REGISTER)
  async register(@Body() payload: RegisterRequestDto) {
    return await this.authService.createUser(payload);
  }
}
