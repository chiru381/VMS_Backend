import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ModelMasterService } from './modelMaster.service';
import { ModelMaster } from './modelMaster.entity';

@Controller('model-master')
export class ModelMasterController {
  constructor(private readonly modelMasterService: ModelMasterService) {}

  @Post()
  async create(
    @Body()
    body: {
      ModelCode?: string;
      ModelDescription?: string;
      ModelImageURL?: string;
      IsActive?: boolean;
      Status?: string;
    },
  ): Promise<ModelMaster> {
    return this.modelMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<ModelMaster[]> {
    return this.modelMasterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<ModelMaster | null> {
    return this.modelMasterService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() data: Partial<ModelMaster>,
  ): Promise<ModelMaster> {
    return this.modelMasterService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: number): Promise<{ message: string }> {
    await this.modelMasterService.delete(id);
    return { message: `ModelMaster record ${id} deleted successfully.` };
  }
}
