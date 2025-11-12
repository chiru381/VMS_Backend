import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('ColourMaster')
export class ColourMaster {
  @PrimaryGeneratedColumn()
  ColourID: number;

  @Column({ length: 25, nullable: true })
  ColourCode: string;

  @Column({ length: 100, nullable: true })
  ColourDescription: string;

  @Column({ default: true })
  IsActive: boolean;

  @Column({ length: 25, default: 'Active' })
  Status: string;

  @CreateDateColumn({ type: 'timestamp', name: 'CreatedDate' })
  CreatedDate: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'ModifiedDate', nullable: true })
  ModifiedDate: Date;
}
