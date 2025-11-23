import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { LevelMasterService } from './levelMaster.service';
import { LevelMaster } from './levelMaster.entity';

@Controller('level-master')
export class LevelMasterController {
  constructor(private readonly levelMasterService: LevelMasterService) {}

  @Post()
  async create(
    @Body() body: { LevelName: string; Status?: string; IsActive?: boolean },
  ): Promise<LevelMaster> {
    return this.levelMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<LevelMaster[]> {
    return this.levelMasterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<LevelMaster> {
    return this.levelMasterService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: Partial<LevelMaster>,
  ): Promise<LevelMaster> {
    return this.levelMasterService.update(id, body);
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    return this.levelMasterService.delete(id);
  }
}
