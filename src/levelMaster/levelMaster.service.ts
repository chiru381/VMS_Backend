import { Injectable } from '@nestjs/common';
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
}
