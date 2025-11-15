import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('VariantMaster')
export class VariantMaster {
  @PrimaryGeneratedColumn()
  VariantID: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  VariantCode: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  VariantDescription: string;

  @Column({ type: 'boolean', default: true })
  IsActive: boolean;

  @Column({ type: 'varchar', length: 25, default: 'Active' })
  Status: string;

  @CreateDateColumn({ type: 'timestamp', name: 'CreatedDate' })
  CreatedDate: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'ModifiedDate', nullable: true })
  ModifiedDate: Date;
}
