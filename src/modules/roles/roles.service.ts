import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { applyPagination, applySorting } from '@utils/helpers';
import { RoleDto, RoleQueryParamsDto } from './dto/role.dto';
import { RolePermission } from './entities/role-permission.entity';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
    @InjectRepository(RolePermission)
    private readonly rolePermissionRepository: Repository<RolePermission>
  ) {}
  
  async findAll(queryParams: RoleQueryParamsDto) {
    const queryBuilder = this.roleRepository.createQueryBuilder('role');
    
    if (queryParams.search) {
      queryBuilder.where('name LIKE :search OR description LIKE :search', {
        search: `%${queryParams.search}%`,
      });
    }
    
    applySorting(queryBuilder, queryParams.sort, 'role');
    applyPagination(queryBuilder, queryParams.page, queryParams.limit);
    
    const [results, total] = await queryBuilder.getManyAndCount();
    
    return {
      roles: results,
      totalNumberOfRows: total
    };
  }
  
  async findOptions() {
    const roles = await this.roleRepository.find({
      select: ['id', 'name'],
      order: { name: 'ASC' }
    });
    
    return roles.map(role => ({
      label: role.name,
      value: role.id
    }));
  }
  
  async findOne(id: number) {
    const role = await this.roleRepository.findOne({
      where: { id },
      relations: ['permissions']
    });
    
    if (!role) {
      throw new HttpException(`Role with ID ${id} not found`, HttpStatus.NOT_FOUND);
    }
    
    return role;
  }
  
  async create(roleDto: RoleDto) {
    const newRole = this.roleRepository.create(roleDto);
    const createdRole = await this.roleRepository.save(newRole);
    
    if (!createdRole) {
      throw new HttpException('Role creation failed', HttpStatus.BAD_REQUEST);
    }
    
    return createdRole;
  }
  
  async update(roleDto: RoleDto) {
    const role = await this.roleRepository.findOne({ where: { id: roleDto.id } });
    
    if (!role) {
      throw new HttpException(`Role with ID ${roleDto.id} not found`, HttpStatus.NOT_FOUND);
    }
    
    Object.assign(role, roleDto);
    
    const updatedRole = await this.roleRepository.save(role);
    
    if (!updatedRole) {
      throw new HttpException('Role update failed', HttpStatus.BAD_REQUEST);
    }
    
    return updatedRole;
  }
  
  async getPermissions(roleId: number) {
    const permissions = await this.rolePermissionRepository.find({ where: { role_id: roleId } });
    
    return permissions.map(permission => permission.permission_id);
  }
  
  async savePermissions(roleId: number, permissionIds: number[]) {
    const role = await this.roleRepository.findOne({ where: { id: roleId } });
    
    if (!role) {
      throw new HttpException(`Role with ID ${roleId} not found`, HttpStatus.NOT_FOUND);
    }
    
    await this.rolePermissionRepository.delete({ role_id: roleId });
    
    if (permissionIds && permissionIds.length) {
      const rolePermissions = permissionIds.map(permissionId => ({
        role_id: roleId,
        permission_id: permissionId
      }));
      
      await this.rolePermissionRepository.save(rolePermissions);
    }
    
    return {
      message: 'Permissions updated successfully'
    };
  }
  
}