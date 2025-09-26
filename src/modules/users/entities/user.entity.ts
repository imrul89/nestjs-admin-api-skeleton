import bcryptjs from 'bcryptjs';
import { Exclude } from 'class-transformer';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  BeforeInsert,
  BeforeUpdate, DeleteDateColumn
} from 'typeorm';
import { Role } from '@modules/roles/entities/role.entity';
import { BaseEntity } from '@shared/entities/base.entity';

@Entity('users')
export class User extends BaseEntity {
  @PrimaryGeneratedColumn('increment')
  id: number;
  
  @Column({ type: 'varchar', length: 100 })
  name: string;
  
  @Column({ type: 'varchar', length: 50, unique: true })
  username: string;
  
  @Column({ type: 'varchar', length: 255 })
  @Exclude()
  password: string;
  
  @Column({ type: 'varchar', length: 150 })
  email: string;
  
  @Column({ type: 'tinyint', default: 1 })
  status: number;
  
  @DeleteDateColumn()
  deleted_at?: Date;
  
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      this.password = await bcryptjs.hash(this.password, 10);
    }
  }
  
  @ManyToMany(() => Role, (role) => role.users)
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: Role[];
  
  role_ids: number[];
}