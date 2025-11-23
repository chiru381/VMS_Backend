import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('UserMaster')
export class UserMaster {
  @PrimaryGeneratedColumn()
  UserID: number;

  @Column({ type: 'varchar', length: 100, nullable: true })
  UserName: string;

  @Column({ type: 'varchar', length: 100, unique: true, nullable: true })
  Email: string;

  @Column({ type: 'varchar', length: 15, nullable: true })
  Mobile: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  Designation: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  Password: string;

  @Column({ type: 'varchar', length: 25, default: 'Active' })
  Status: string;

  @Column({ type: 'boolean', default: true })
  IsActive: boolean;

  @CreateDateColumn({ type: 'timestamp', name: 'CreatedDate' })
  CreatedDate: Date;

  @UpdateDateColumn({ type: 'timestamp', name: 'ModifiedDate', nullable: true })
  ModifiedDate: Date;
}
