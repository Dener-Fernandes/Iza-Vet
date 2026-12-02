import { IOwner } from '../interfaces/owner.interface';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Owner } from '../entities/owner.entity';
import { FindManyOptions, Repository } from 'typeorm';

@Injectable()
export class OwnersRepository {
  constructor(
    @InjectRepository(Owner)
    private readonly repository: Repository<Owner>,
  ) {}

  create(data: Partial<IOwner>): IOwner {
    return this.repository.create(data);
  }

  async save(owner: IOwner): Promise<IOwner> {
    return await this.repository.save(owner);
  }

  async findOneById(id: string): Promise<IOwner | null> {
    return this.repository.findOneBy({ id });
  }

  async findAndCount(
    options: FindManyOptions<Owner>,
  ): Promise<[IOwner[], number]> {
    return await this.repository.findAndCount(options);
  }

  async softDelete(id: string): Promise<void> {
    await this.repository.softDelete(id);
  }
}
