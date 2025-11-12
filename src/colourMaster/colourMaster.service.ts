import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ColourMaster } from './colourMaster.entity';

@Injectable()
export class ColourMasterService {
  constructor(
    @InjectRepository(ColourMaster)
    private readonly colourMasterRepository: Repository<ColourMaster>,
  ) {}

  async create(data: Partial<ColourMaster>): Promise<ColourMaster> {
    const newColour = this.colourMasterRepository.create(data);
    return this.colourMasterRepository.save(newColour);
  }

  async findAll(): Promise<ColourMaster[]> {
    return this.colourMasterRepository.find();
  }

  async findOne(id: number): Promise<ColourMaster | null> {
    return this.colourMasterRepository.findOneBy({ ColourID: id });
  }

  async update(id: number, data: Partial<ColourMaster>): Promise<ColourMaster> {
    await this.colourMasterRepository.update(id, data);
    const updated = await this.findOne(id);
    if (!updated) throw new Error(`Colour with ID ${id} not found`);
    return updated;
  }

  async delete(id: number): Promise<void> {
    await this.colourMasterRepository.delete(id);
  }
}
