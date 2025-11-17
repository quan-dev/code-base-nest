import { HttpStatus, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';

import { BaseHttpException } from '@/exceptions/base-http.exception';
import { UserService } from '@/modules/users/v1/user.service';
import { ERROR_CODES } from '@/shared/definitions/constants/shared.const';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private userService: UserService) {
    super({
      passwordField: 'password',
      usernameField: 'email',
    });
  }

  async validate(email: string, password: string) {
    const user = await this.userService.validateUser(email, password);
    if (!user)
      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: null,
          message: 'Invalid email or password',
        },
        HttpStatus.BAD_REQUEST,
      );

    return user;
  }
}
