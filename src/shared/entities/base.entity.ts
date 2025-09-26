import { CreateDateColumn, UpdateDateColumn, Column } from 'typeorm';

export abstract class BaseEntity {
  @CreateDateColumn({ type: 'datetime', nullable: true })
  created_at: string;
  
  @UpdateDateColumn({ type: 'datetime', nullable: true })
  updated_at: string;
  
  @Column({ type: 'int', nullable: true })
  created_by: number;
  
  @Column({ type: 'int', nullable: true })
  updated_by: number;
}
