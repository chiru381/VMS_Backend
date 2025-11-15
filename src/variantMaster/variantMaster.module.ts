import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VariantMaster } from './variantMaster.entity';
import { VariantMasterService } from './variantMaster.service';
import { VariantMasterController } from './variantMaster.controller';

@Module({
  imports: [TypeOrmModule.forFeature([VariantMaster])],
  providers: [VariantMasterService],
  controllers: [VariantMasterController],
})
export class VariantMasterModule {}
