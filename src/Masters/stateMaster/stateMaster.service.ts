import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StateMaster } from './stateMaster.entity';

@Injectable()
export class StateMasterService {
  constructor(
    @InjectRepository(StateMaster)
    private readonly stateRepo: Repository<StateMaster>,
  ) {}

  findAll(): Promise<StateMaster[]> {
    return this.stateRepo.find({ relations: ['nation'] });
  }

  async findOne(id: number): Promise<StateMaster> {
    const state = await this.stateRepo.findOne({
      where: { StateID: id },
      relations: ['nation'],
    });

    if (!state) {
      throw new NotFoundException(`State with ID ${id} not found`);
    }

    return state;
  }

  create(data: Partial<StateMaster>): Promise<StateMaster> {
    const state = this.stateRepo.create(data);
    return this.stateRepo.save(state);
  }

  async update(id: number, data: Partial<StateMaster>): Promise<StateMaster> {
    await this.stateRepo.update(id, data);
    return this.findOne(id);
  }

  async delete(id: number): Promise<{ message: string }> {
    const result = await this.stateRepo.delete(id);

    if (!result.affected) {
      throw new NotFoundException(`State with ID ${id} not found`);
    }

    return { message: 'State deleted successfully' };
  }
}
