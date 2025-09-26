import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { applyPagination, applySorting } from '@utils/helpers';
import { PermissionDto, PermissionQueryParamsDto } from './dto/permission.dto';
import { Permission } from './entities/permission.entity';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepository: Repository<Permission>
  ) {}
  
  async create(permissionDto: PermissionDto) {
    const newPermission = this.permissionRepository.create(permissionDto);
    const createdPermission = await this.permissionRepository.save(newPermission);
    
    if (!createdPermission) {
      throw new HttpException('Permission creation failed', HttpStatus.BAD_REQUEST);
    }
    
    return createdPermission;
  }
  
  async findAll(queryParams: PermissionQueryParamsDto) {
    const queryBuilder = this.permissionRepository.createQueryBuilder('permission');
    
    if (queryParams.search) {
      queryBuilder.where('name LIKE :search OR description LIKE :search', {
        search: `%${queryParams.search}%`,
      });
    }
    
    applySorting(queryBuilder, queryParams.sort, 'permission');
    applyPagination(queryBuilder, queryParams.page, queryParams.limit);
    
    const [results, total] = await queryBuilder.getManyAndCount();
    
    return {
      permissions: results,
      totalNumberOfRows: total
    };
  }
  
  async findOne(id: number) {
    const permission = await this.permissionRepository.findOne({ where: { id } });
    
    if (!permission) {
      throw new HttpException(`Permission with ID ${id} not found`, HttpStatus.NOT_FOUND);
    }
    
    return permission;
  }
  
  async update(permissionDto: PermissionDto) {
    const permission = await this.permissionRepository.findOne({ where: { id: permissionDto.id } });
    
    if (!permission) {
      throw new HttpException(`Permission with ID ${permissionDto.id} not found`, HttpStatus.NOT_FOUND);
    }
    
    Object.assign(permission, permissionDto);
    
    const updatedPermission = await this.permissionRepository.save(permission);
    
    if (!updatedPermission) {
      throw new HttpException('Permission update failed', HttpStatus.BAD_REQUEST);
    }
    
    return updatedPermission;
  }
  
}