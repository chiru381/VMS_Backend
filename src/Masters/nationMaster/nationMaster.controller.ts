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

import { ApiTags, ApiBody } from '@nestjs/swagger';

import { NationMasterService } from './nationMaster.service';
import { CreateNationDto } from './create-nation.dto';
import { UpdateNationDto } from './update-nation.dto';
import { NationMaster } from './nationMaster.entity';

@ApiTags('NationMaster')
@Controller('nation-master')
export class NationMasterController {
  constructor(private readonly nationMasterService: NationMasterService) {}

  @Post()
  @ApiBody({ type: CreateNationDto })
  async create(@Body() body: CreateNationDto): Promise<NationMaster> {
    return this.nationMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<NationMaster[]> {
    return this.nationMasterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<NationMaster> {
    return this.nationMasterService.findOne(id);
  }

  @Put(':id')
  @ApiBody({ type: UpdateNationDto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateNationDto,
  ): Promise<NationMaster> {
    return this.nationMasterService.update(id, data);
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    return this.nationMasterService.delete(id);
  }
}
