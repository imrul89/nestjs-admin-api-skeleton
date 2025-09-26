import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany
} from 'typeorm';
import { Role } from '@modules/roles/entities/role.entity';

@Entity('permissions')
export class Permission {
  @PrimaryGeneratedColumn('increment')
  id: number;
  
  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;
  
  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;
  
  @ManyToMany(() => Role, (role) => role.permissions)
  roles: Role[];
}