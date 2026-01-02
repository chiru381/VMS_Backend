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

  findAll(): Promise<NationMaster[]> {
    return this.nationRepo.find({ relations: ['states'] });
  }

  async findOne(id: number): Promise<NationMaster> {
    const nation = await this.nationRepo.findOne({
      where: { NationID: id },
      relations: ['states'],
    });

    if (!nation) {
      throw new NotFoundException(`Nation with ID ${id} not found`);
    }

    return nation;
  }

  create(data: Partial<NationMaster>): Promise<NationMaster> {
    const nation = this.nationRepo.create(data);
    return this.nationRepo.save(nation);
  }

  async update(id: number, data: Partial<NationMaster>): Promise<NationMaster> {
    await this.nationRepo.update(id, data);
    return this.findOne(id);
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.nationRepo.delete(id);

    if (!result.affected) {
      throw new NotFoundException(`Nation with ID ${id} not found`);
    }

    return { message: 'Nation deleted successfully' };
  }
}
