import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserMaster } from './userMaster.entity';

@Injectable()
export class UserMasterService {
  constructor(
    @InjectRepository(UserMaster)
    private readonly userRepo: Repository<UserMaster>,
  ) {}

  // Get all users
  findAll(): Promise<UserMaster[]> {
    return this.userRepo.find();
  }

  // Get one user by ID with NotFoundException
  async findOne(id: number): Promise<UserMaster> {
    const user = await this.userRepo.findOne({
      where: { UserID: id },
    });

    if (!user) {
      throw new NotFoundException(`UserMaster with ID ${id} not found`);
    }

    return user;
  }

  // Create new user
  create(data: Partial<UserMaster>): Promise<UserMaster> {
    const newUser = this.userRepo.create(data);
    return this.userRepo.save(newUser);
  }

  // Update user
  async update(id: number, data: Partial<UserMaster>): Promise<UserMaster> {
    await this.userRepo.update(id, data);
    return this.findOne(id);
  }

  async delete(id: number): Promise<{ message: string }> {
    await this.userRepo.delete(id);
    return { message: 'User deleted successfully' };
  }
}
