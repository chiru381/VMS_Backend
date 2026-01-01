import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NationMaster } from './nationMaster.entity';

@Injectable()
export class NationMasterService {
  constructor(
    @InjectRepository(NationMaster)
    private readonly nationRepo: Repository<NationMaster>,
  ) {}

  // Get all nations
  findAll(): Promise<NationMaster[]> {
    return this.nationRepo.find();
  }

  // Get one nation by ID
  async findOne(id: number): Promise<NationMaster> {
    const nation = await this.nationRepo.findOne({
      where: { NationID: id },
    });

    if (!nation) {
      throw new NotFoundException(`NationMaster with ID ${id} not found`);
    }

    return nation;
  }

  // Create new nation
  create(data: Partial<NationMaster>): Promise<NationMaster> {
    const newNation = this.nationRepo.create(data);
    return this.nationRepo.save(newNation);
  }

  // Update nation
  async update(id: number, data: Partial<NationMaster>): Promise<NationMaster> {
    await this.nationRepo.update(id, data);
    return this.findOne(id);
  }

  // Delete nation
  async delete(id: number): Promise<{ message: string }> {
    await this.nationRepo.delete(id);
    return { message: 'Nation deleted successfully' };
  }
}
