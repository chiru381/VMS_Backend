import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ModelMaster } from './modelMaster.entity';

@Injectable()
export class ModelMasterService {
  constructor(
    @InjectRepository(ModelMaster)
    private readonly modelMasterRepository: Repository<ModelMaster>,
  ) {}

  // ✅ Create a new record
  async create(data: Partial<ModelMaster>): Promise<ModelMaster> {
    const newModel = this.modelMasterRepository.create(data);
    return await this.modelMasterRepository.save(newModel);
  }

  // ✅ Get all records
  async findAll(): Promise<ModelMaster[]> {
    return await this.modelMasterRepository.find();
  }

  // ✅ Get one record by ID
  async findOne(id: number): Promise<ModelMaster> {
    const record = await this.modelMasterRepository.findOne({
      where: { ModelMasterID: id },
    });
    if (!record) {
      throw new NotFoundException(`ModelMaster with ID ${id} not found`);
    }
    return record;
  }

  // ✅ Update a record by ID
  async update(id: number, data: Partial<ModelMaster>): Promise<ModelMaster> {
    const record = await this.findOne(id); // first check existence
    Object.assign(record, data);
    return await this.modelMasterRepository.save(record); // save updated entity
  }

  // ✅ Delete a record by ID
  async delete(id: number): Promise<void> {
    const record = await this.findOne(id);
    await this.modelMasterRepository.remove(record);
  }
}
