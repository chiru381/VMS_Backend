import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StateMaster } from './stateMaster.entity';
import { StateMasterService } from './stateMaster.service';
import { StateMasterController } from './stateMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([StateMaster])],
  controllers: [StateMasterController],
  providers: [StateMasterService],
})
export class StateMasterModule {}
