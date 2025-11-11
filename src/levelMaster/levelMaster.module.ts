import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LevelMaster } from './levelMaster.entity';
import { LevelMasterService } from './levelMaster.service';
import { LevelMasterController } from './levelMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([LevelMaster])],
  providers: [LevelMasterService],
  controllers: [LevelMasterController],
})
export class LevelMasterModule {}
