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
  constructor(private readonly service: NationMasterService) {}

  @Post()
  @ApiBody({ type: CreateNationDto })
  create(@Body() body: CreateNationDto): Promise<NationMaster> {
    return this.service.create(body);
  }

  @Get()
  findAll(): Promise<NationMaster[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<NationMaster> {
    return this.service.findOne(id);
  }

  @Put(':id')
  @ApiBody({ type: UpdateNationDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateNationDto,
  ): Promise<NationMaster> {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
    return this.service.delete(id);
  }
}
