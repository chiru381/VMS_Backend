import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ModelMaster')
export class ModelMaster {
  @PrimaryGeneratedColumn()
  ModelMasterID: number;

  @Column({ type: 'varchar', length: 50, nullable: true })
  ModelCode: string;

  @Column({ type: 'varchar', length: 150, nullable: true })
  ModelDescription: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  ModelImageURL: string;

  @Column({ type: 'boolean', default: true })
  IsActive: boolean;

  @Column({ type: 'varchar', default: 'Active' })
  Status: string;

  @CreateDateColumn({ type: 'timestamp', name: 'CreatedDate' })
  CreatedDate: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'ModifiedDate', nullable: true })
  ModifiedDate: Date;
}
