import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { OrganizationEntity } from './entities/organization.entity.js';
import type { Repository } from 'typeorm';
import { CreateOrganizationDto } from './dto/create-organization.dto.js';

@Injectable()
export class OrganizationsService {
  constructor(
    @InjectRepository(OrganizationEntity)
    private readonly organizationRepository: Repository<OrganizationEntity>,
  ) {}

  async create(dto: CreateOrganizationDto) {
    const entity = this.organizationRepository.create(dto);
    return this.organizationRepository.save(entity);
  }

  findAll() {
    return this.organizationRepository.find({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const item = await this.organizationRepository.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Organization not found');
    return item;
  }
}
