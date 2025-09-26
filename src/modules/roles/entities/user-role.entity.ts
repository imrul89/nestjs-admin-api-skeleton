import { Entity, PrimaryColumn } from 'typeorm';

@Entity('user_roles')
export class UserRole {
  @PrimaryColumn({ type: 'int' })
  user_id: number;
  
  @PrimaryColumn({ type: 'int' })
  role_id: number;
}