import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NationMaster } from './nationMaster.entity';
import { NationMasterService } from './nationMaster.service';
import { NationMasterController } from './nationMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([NationMaster])],
  controllers: [NationMasterController],
  providers: [NationMasterService],
})
export class NationMasterModule {}
