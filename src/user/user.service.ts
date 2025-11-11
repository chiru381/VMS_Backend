import {
  Injectable,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(userData: Partial<User>): Promise<User> {
    try {
      const user = this.userRepository.create(userData);
      return await this.userRepository.save(user);
    } catch (error: unknown) {
      const err = error as { code?: string; driverError?: { code?: string } };

      const errorCode: string | null =
        err?.code ?? err?.driverError?.code ?? null;

      if (errorCode === '23505') {
        throw new ConflictException('Email already exists');
      }

      throw new InternalServerErrorException('Something went wrong');
    }
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }
}
