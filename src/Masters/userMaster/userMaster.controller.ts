import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { UserMasterService } from './userMaster.service';
import { UserMaster } from './userMaster.entity';

@Controller('user-master')
export class UserMasterController {
  constructor(private readonly userMasterService: UserMasterService) {}

  @Post()
  async create(
    @Body()
    body: Partial<UserMaster>,
  ): Promise<UserMaster> {
    return this.userMasterService.create(body);
  }

  @Get()
  async findAll(): Promise<UserMaster[]> {
    return this.userMasterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<UserMaster | null> {
    return this.userMasterService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() data: Partial<UserMaster>,
  ): Promise<UserMaster> {
    return this.userMasterService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: number): Promise<{ message: string }> {
    return this.userMasterService.delete(id);
  }
}
