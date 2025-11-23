import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('LevelMaster')
export class LevelMaster {
  @PrimaryGeneratedColumn()
  LevelID: number;

  @Column({ type: 'varchar', length: 25, nullable: true })
  LevelName: string;

  @Column({ type: 'boolean', default: true })
  IsActive: boolean;

  @Column({ type: 'varchar', length: 25, default: 'Active' })
  Status: string;

  // ✅ Remove manual default — TypeORM auto-handles CreatedDate
  @CreateDateColumn({ type: 'timestamp', name: 'CreatedDate' })
  CreatedDate: Date;

  // ✅ Use nullable UpdateDateColumn (auto updates on entity save)
  @UpdateDateColumn({ type: 'timestamp', name: 'ModifiedDate', nullable: true })
  ModifiedDate: Date;
}
