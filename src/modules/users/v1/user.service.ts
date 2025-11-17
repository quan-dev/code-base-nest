import { HttpStatus, Injectable } from '@nestjs/common';
import { compare, hash } from 'bcryptjs';

import { BaseHttpException } from '@/exceptions/base-http.exception';
import { UserEntity } from '@/modules/users/entities/user.entity';
import { UserRepository } from '@/modules/users/repositories/user.repository';
import { ERROR_CODES } from '@/shared/definitions/constants/shared.const';

@Injectable()
export class UserService {
  constructor(private userRepository: UserRepository) {}

  async createUser(payload: Partial<UserEntity>) {
    if (!payload.password)
      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: null,
          message: 'Password is required',
        },
        HttpStatus.BAD_REQUEST,
      );

    const errors: { fields: string[] } = { fields: [] };
    const existingEmail = await this.findUserByEmail(payload.email || '');
    const existingUsername = await this.findUserByUsername(
      payload.username || '',
    );

    if (existingEmail) errors.fields.push('email');
    if (existingUsername) errors.fields.push('username');

    if (errors.fields.length > 0)
      throw new BaseHttpException(
        {
          code: ERROR_CODES.ERR_500,
          data: errors,
          message: 'Fields already exist',
        },
        HttpStatus.CONFLICT,
      );

    const user = this.userRepository.createUser(payload);

    user.password = await hash(payload.password, 10);
    user.createdAt = new Date();
    user.updatedAt = new Date();

    return await this.userRepository.saveUser(user);
  }

  async findUserByEmail(email: string) {
    return await this.userRepository.findUserBy({ email });
  }

  async findUserById(userId: string) {
    return await this.userRepository.findUserBy({ id: userId });
  }

  async findUserByUsername(username: string) {
    return await this.userRepository.findUserBy({ username });
  }

  async validateUser(email: string, password: string) {
    const user = await this.userRepository.findUserByWithPassword({ email });
    if (!user) return null;

    const isValid = await compare(password, user.password);
    if (!isValid) return null;

    return user;
  }
}
