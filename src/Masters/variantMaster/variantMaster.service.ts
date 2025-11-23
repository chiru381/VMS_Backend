import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VariantMaster } from './variantMaster.entity';

@Injectable()
export class VariantMasterService {
  constructor(
    @InjectRepository(VariantMaster)
    private readonly variantMasterRepository: Repository<VariantMaster>,
  ) {}

  async create(data: Partial<VariantMaster>): Promise<VariantMaster> {
    const newVariant = this.variantMasterRepository.create(data);
    return await this.variantMasterRepository.save(newVariant);
  }

  async findAll(): Promise<VariantMaster[]> {
    return await this.variantMasterRepository.find();
  }

  async findOne(id: number): Promise<VariantMaster> {
    const record = await this.variantMasterRepository.findOne({
      where: { VariantID: id },
    });
    if (!record) {
      throw new NotFoundException(`VariantMaster with ID ${id} not found`);
    }
    return record;
  }

  async update(
    id: number,
    data: Partial<VariantMaster>,
  ): Promise<VariantMaster> {
    const record = await this.findOne(id);
    if (!record) {
      throw new NotFoundException(`VariantMaster with ID ${id} not found`);
    }

    const updatedRecord = Object.assign(record, data);
    return await this.variantMasterRepository.save(updatedRecord);
  }

  async delete(id: number): Promise<void> {
    const record = await this.findOne(id);
    await this.variantMasterRepository.remove(record);
  }
}
