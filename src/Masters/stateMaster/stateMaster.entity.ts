import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { NationMaster } from '../nationMaster/nationMaster.entity';

@Entity('StateMaster')
export class StateMaster {
  @PrimaryGeneratedColumn()
  StateID: number;

  @Column({ type: 'varchar', length: 100 })
  StateName: string;

  @Column({ type: 'int' })
  NationID: number;

  @ManyToOne(() => NationMaster, (nation) => nation.states, {
    onDelete: 'RESTRICT',
    onUpdate: 'CASCADE',
  })
  @JoinColumn({ name: 'NationID' })
  nation: NationMaster;

  @Column({ type: 'int', nullable: true })
  Odoo_StateID?: number;

  @Column({ type: 'boolean', nullable: true })
  Odoo_SyncStatus?: boolean;

  @Column({ type: 'boolean', default: true })
  IsActive: boolean;

  @Column({ type: 'varchar', length: 25, default: 'Active' })
  Status: string;

  @CreateDateColumn({
    type: 'timestamp',
    name: 'CreatedDate',
    default: () => 'CURRENT_TIMESTAMP',
  })
  CreatedDate: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    name: 'ModifiedDate',
    nullable: true,
  })
  ModifiedDate: Date;
}
