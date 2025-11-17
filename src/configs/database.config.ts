import { TypeOrmModuleOptions } from '@nestjs/typeorm';

import { UserEntity } from '@/modules/users/entities/user.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  database: process.env.POSTGRES_NAME || 'codebase',

  entities: [UserEntity],

  host: process.env.POSTGRES_HOST || 'localhost',
  migrations: ['@@/migrations/*.ts'],
  password: process.env.POSTGRES_PASSWORD || '112233',
  port: Number(process.env.POSTGRES_PORT) || 5432,
  synchronize: false,
  type: 'postgres',
  username: process.env.POSTGRES_USERNAME || 'postgres',
};
