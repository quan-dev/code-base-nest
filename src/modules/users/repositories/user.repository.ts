import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UserEntity } from '@/modules/users/entities/user.entity';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  createUser(user: Partial<UserEntity>) {
    return this.userRepository.create(user);
  }

  findUserBy(user: Partial<UserEntity>) {
    return this.userRepository.findOneBy(user);
  }

  findUserByWithPassword(user: Partial<UserEntity>) {
    return this.userRepository
      .createQueryBuilder('user')
      .where(user)
      .addSelect('user.password')
      .getOne();
  }

  saveUser(user: UserEntity) {
    return this.userRepository.save(user);
  }
}
