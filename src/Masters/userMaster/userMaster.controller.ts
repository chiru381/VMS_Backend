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

import { UserMasterService } from './userMaster.service';
import { CreateUserDto } from './create-user.dto';
import { UpdateUserDto } from './update-user.dto';
import { UserMaster } from './userMaster.entity';

@ApiTags('UserMaster')
@Controller('user-master')
export class UserMasterController {
  constructor(private readonly userMasterService: UserMasterService) {}

  @Post()
  @ApiBody({ type: CreateUserDto })
  async create(@Body() body: CreateUserDto): Promise<UserMaster> {
    return this.userMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<UserMaster[]> {
    return this.userMasterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<UserMaster> {
    return this.userMasterService.findOne(id);
  }

  @Put(':id')
  @ApiBody({ type: UpdateUserDto })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateUserDto,
  ): Promise<UserMaster> {
    return this.userMasterService.update(id, data);
  }

  @Delete(':id')
  async delete(
    @Param('id', ParseIntPipe)
    id: number,
  ): Promise<{ message: string }> {
    return this.userMasterService.delete(id);
  }
}
