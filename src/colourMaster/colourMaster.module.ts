import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ColourMaster } from './colourMaster.entity';
import { ColourMasterService } from './colourMaster.service';
import { ColourMasterController } from './colourMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ColourMaster])],
  controllers: [ColourMasterController],
  providers: [ColourMasterService],
})
export class ColourMasterModule {}
