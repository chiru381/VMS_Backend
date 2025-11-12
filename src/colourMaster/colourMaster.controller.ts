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
import { ColourMasterService } from './colourMaster.service';
import { ColourMaster } from './colourMaster.entity';

@Controller('colour-master')
export class ColourMasterController {
  constructor(private readonly colourMasterService: ColourMasterService) {}

  // Create Colour
  @Post()
  async create(@Body() data: Partial<ColourMaster>) {
    return this.colourMasterService.create(data);
  }

  // Get all Colours
  @Get()
  async findAll() {
    return this.colourMasterService.findAll();
  }

  // Get Colour by ID
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.colourMasterService.findOne(id);
  }

  // Update Colour by ID
  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<ColourMaster>,
  ) {
    return this.colourMasterService.update(id, data);
  }

  // Delete Colour by ID
  @Delete(':id')
  async delete(@Param('id', ParseIntPipe) id: number) {
    return this.colourMasterService.delete(id);
  }
}
