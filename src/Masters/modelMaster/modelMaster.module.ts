import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModelMaster } from './modelMaster.entity';
import { ModelMasterService } from './modelMaster.service';
import { ModelMasterController } from './modelMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ModelMaster])],
  providers: [ModelMasterService],
  controllers: [ModelMasterController],
})
export class ModelMasterModule {}
