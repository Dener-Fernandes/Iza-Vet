import { Injectable, NotFoundException } from '@nestjs/common';
import { OwnersRepository } from '../repositories/owners.repository';
import { CreateOwnerDto } from '../dtos/create-owner.dto';
import { IOwner } from '../interfaces/owner.interface';
import { PaginationQueryDto } from 'src/common/dto/pagination-query.dto';
import { UpdateOwnerDto } from '../dtos/update-owner.dto';

@Injectable()
export class OwnersService {
  constructor(private readonly ownersRepository: OwnersRepository) {}

  async create(createOwnerDto: CreateOwnerDto): Promise<IOwner> {
    const owner = this.ownersRepository.create(createOwnerDto);

    return this.ownersRepository.save(owner);
  }

  async findAll(paginationQuery: PaginationQueryDto) {
    const { page = 1, limit = 10 } = paginationQuery;

    const [data, total] = await this.ownersRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string): Promise<IOwner> {
    const owner = await this.ownersRepository.findOneById(id);

    if (!owner) throw new NotFoundException(`Owner with id ${id} not found`);

    return owner;
  }

  async update(id: string, updateOwnerDto: UpdateOwnerDto): Promise<IOwner> {
    const owner = await this.findOne(id);

    Object.assign(owner, updateOwnerDto);

    return this.ownersRepository.save(owner);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);

    await this.ownersRepository.softDelete(id);
  }
}
