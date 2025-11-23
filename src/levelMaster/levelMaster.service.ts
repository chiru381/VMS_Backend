import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LevelMaster } from './levelMaster.entity';

@Injectable()
export class LevelMasterService {
  constructor(
    @InjectRepository(LevelMaster)
    private readonly levelMasterRepository: Repository<LevelMaster>,
  ) {}

  async create(data: Partial<LevelMaster>): Promise<LevelMaster> {
    const newLevel = this.levelMasterRepository.create(data);
    return this.levelMasterRepository.save(newLevel);
  }

  async findAll(): Promise<LevelMaster[]> {
    return this.levelMasterRepository.find();
  }

  // GET ONE
  async findOne(id: number): Promise<LevelMaster> {
    const record = await this.levelMasterRepository.findOne({
      where: { LevelID: id }, // Make sure LevelID exists in entity
    });

    if (!record) {
      throw new NotFoundException(`LevelMaster with ID ${id} not found`);
    }

    return record;
  }

  // UPDATE
  async update(id: number, data: Partial<LevelMaster>): Promise<LevelMaster> {
    await this.findOne(id); // Checks if exists

    await this.levelMasterRepository.update(id, data);

    return this.findOne(id); // Return updated record
  }

  // DELETE
  async delete(id: number): Promise<{ message: string }> {
    await this.findOne(id); // Checks if exists

    await this.levelMasterRepository.delete(id);

    return { message: `LevelMaster with ID ${id} deleted successfully` };
  }
}
