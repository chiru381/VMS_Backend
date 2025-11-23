import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMaster } from './userMaster.entity';
import { UserMasterService } from './userMaster.service';
import { UserMasterController } from './userMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([UserMaster])],
  controllers: [UserMasterController],
  providers: [UserMasterService],
})
export class UserMasterModule {}
