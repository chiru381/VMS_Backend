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
import { StateMasterService } from './stateMaster.service';
import { CreateStateDto } from './create-state.dto';
import { UpdateStateDto } from './update-state.dto';
import { StateMaster } from './stateMaster.entity';

@ApiTags('StateMaster')
@Controller('state-master')
export class StateMasterController {
  constructor(private readonly service: StateMasterService) {}

  @Post()
  @ApiBody({ type: CreateStateDto })
  create(@Body() body: CreateStateDto): Promise<StateMaster> {
    return this.service.create(body);
  }

  @Get()
  findAll(): Promise<StateMaster[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<StateMaster> {
    return this.service.findOne(id);
  }

  @Put(':id')
  @ApiBody({ type: UpdateStateDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateStateDto,
  ): Promise<StateMaster> {
    return this.service.update(id, body);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number): Promise<{ message: string }> {
    return this.service.delete(id);
  }
}
