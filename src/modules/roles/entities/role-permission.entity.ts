import { Entity, PrimaryColumn } from 'typeorm';

@Entity('role_permissions')
export class RolePermission {
  @PrimaryColumn({ type: 'int' })
  role_id: number;
  
  @PrimaryColumn({ type: 'int' })
  permission_id: number;
}