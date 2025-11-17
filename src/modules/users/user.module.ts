import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserEntity } from './entities/user.entity';
import { UserRepository } from './repositories/user.repository';
import { UserController } from './v1/user.controller';
import { UserService } from './v1/user.service';

@Module({
  controllers: [UserController],
  exports: [UserService, UserRepository],
  imports: [TypeOrmModule.forFeature([UserEntity])],
  providers: [UserService, UserRepository],
})
export class UserModule {}
