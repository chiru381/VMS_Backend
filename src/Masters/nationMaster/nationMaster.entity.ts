import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { StateMaster } from '../stateMaster/stateMaster.entity';

@Entity('NationMaster')
export class NationMaster {
  @PrimaryGeneratedColumn()
  NationID: number;

  @Column({ type: 'varchar', length: 100 })
  NationName: string;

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

  // One Nation → Many States
  @OneToMany(() => StateMaster, (state) => state.nation)
  states: StateMaster[];
}
