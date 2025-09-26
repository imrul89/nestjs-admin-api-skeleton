import { Permission } from 'src/modules/permissions/entities/permission.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany, JoinTable
} from 'typeorm';
import { User } from '@modules/users/entities/user.entity';

@Entity('roles')
export class Role {
  @PrimaryGeneratedColumn('increment')
  id: number;
  
  @Column({ type: 'varchar', length: 50, unique: true })
  name: string;
  
  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;
  
  @ManyToMany(() => User, (user) => user.roles)
  users: User[];
  
  @ManyToMany(() => Permission, (permission) => permission.roles)
  @JoinTable({
    name: 'role_permissions',
    joinColumn: { name: 'role_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'permission_id', referencedColumnName: 'id' }
  })
  permissions: Permission[];
}