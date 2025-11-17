import { Exclude } from 'class-transformer';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { EUserRole } from '@/shared/definitions/enums/shared.enum';

@Entity('users')
export class UserEntity {
  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  createdAt: Date;

  @Column({ name: 'display_name' })
  displayName: string;

  @Column({ unique: true })
  email: string;

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ select: false })
  @Exclude()
  password: string;

  @Column({ default: EUserRole.User, enum: EUserRole, type: 'enum' })
  role: EUserRole;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updatedAt: Date;

  @Column({ unique: true })
  username: string;
}
