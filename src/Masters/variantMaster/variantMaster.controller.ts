import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { VariantMasterService } from './variantMaster.service';
import { VariantMaster } from './variantMaster.entity';

@Controller('variant-master')
export class VariantMasterController {
  constructor(private readonly variantMasterService: VariantMasterService) {}

  @Post()
  async create(
    @Body()
    body: {
      VariantCode?: string;
      VariantDescription?: string;
      IsActive?: boolean;
      Status?: string;
    },
  ): Promise<VariantMaster> {
    return this.variantMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<VariantMaster[]> {
    return this.variantMasterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<VariantMaster | null> {
    return this.variantMasterService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() data: Partial<VariantMaster>,
  ): Promise<VariantMaster> {
    return this.variantMasterService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: number): Promise<{ message: string }> {
    await this.variantMasterService.delete(id);
    return { message: `VariantMaster record ${id} deleted successfully.` };
  }
}
