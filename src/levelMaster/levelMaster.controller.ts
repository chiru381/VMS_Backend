import { Controller, Get, Post, Body } from '@nestjs/common';
import { LevelMasterService } from './levelMaster.service';
import { LevelMaster } from './levelMaster.entity';

@Controller('level-master')
export class LevelMasterController {
  constructor(private readonly levelMasterService: LevelMasterService) {}

  @Post()
  async create(
    @Body() body: { LevelName: string; Status?: string },
  ): Promise<LevelMaster> {
    return this.levelMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<LevelMaster[]> {
    return this.levelMasterService.findAll();
  }
}
