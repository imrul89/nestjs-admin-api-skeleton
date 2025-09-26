import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { instanceToPlain } from 'class-transformer';
import { Repository } from 'typeorm';
import { UserRole } from '@modules/roles/entities/user-role.entity';
import { User } from '@modules/users/entities/user.entity';
import { applyPagination, applySorting, getCurrentDateTime } from '@utils/helpers';
import { CreateUserDto, UpdateUserDto, UserQueryParamsDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(UserRole)
    private userRoleRepository: Repository<UserRole>
  ) {}
  
  async findAll(queryParams: UserQueryParamsDto) {
    const queryBuilder = this.userRepository.createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'user_roles')
      .select([
        'user.id',
        'user.name',
        'user.username',
        'user.email',
        'user.status',
        'user_roles'
      ]);
    
    if (queryParams.search) {
      queryBuilder.where('user.name LIKE :search OR user.username LIKE :search', {
        search: `%${queryParams.search}%`,
      });
    }
    
    applySorting(queryBuilder, queryParams.sort, 'user');
    applyPagination(queryBuilder, queryParams.page, queryParams.limit);
    
    const [results, total] = await queryBuilder.getManyAndCount();
    
    return {
      users: results,
      totalNumberOfRows: total
    };
  }
  
  async create(userId: number, createUserDto: CreateUserDto) {
    const { role_ids, ...user } = createUserDto;
    
    const userData = {
      ...user,
      created_by: userId,
      created_at: getCurrentDateTime()
    };
    
    const newUser = this.userRepository.create(userData);
    const createdUser = await this.userRepository.save(newUser);
    
    if (!createdUser) {
      throw new HttpException('User not created', HttpStatus.BAD_REQUEST);
    }
    
    if (role_ids && role_ids.length) {
      const userRoles = role_ids.map(roleId => ({
        user_id: createdUser.id,
        role_id: roleId
      }));
      
      await this.userRoleRepository.save(userRoles);
    }
    
    return instanceToPlain(createdUser);
  }
  
  async update(userId: number, updateUserDto: UpdateUserDto) {
    const { role_ids, ...userData } = updateUserDto;
    const user = await this.userRepository.findOne({ where: { id: updateUserDto.id } });
    
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    
    Object.assign(user, { ...userData, updated_by: userId });
    
    const updatedUser = await this.userRepository.save(user);
    
    if (!updatedUser) {
      throw new HttpException('User update failed', HttpStatus.BAD_REQUEST);
    }
    
    if (role_ids && role_ids.length) {
      const userRoles = role_ids.map(roleId => ({
        user_id: updatedUser.id,
        role_id: roleId
      }));
      
      try {
        await this.userRoleRepository.delete({ user_id: updatedUser.id });
        await this.userRoleRepository.save(userRoles);
      } catch {
        throw new HttpException('User roles update failed', HttpStatus.BAD_REQUEST);
      }
    }
    
    return instanceToPlain(updatedUser);
  }
  
  async findOne(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
      select: ['id', 'name', 'username', 'email', 'status']
    });
    
    if (!user) {
      throw new HttpException(`User with ID ${id} not found`, HttpStatus.NOT_FOUND);
    }
    
    const userRoles = await this.userRoleRepository.find({ where: { user_id: id } });
    
    if (userRoles && userRoles.length) {
      user['role_ids'] = userRoles.map(ur => ur.role_id);
    }
    
    return instanceToPlain(user);
  }

  async remove(id: number) {
    const result = await this.userRepository.softDelete(id);
    
    if (!result.affected) {
      throw new HttpException('User deletion failed', HttpStatus.BAD_REQUEST);
    }
    
    return {
      message: `User with ID ${id} deleted successfully`
    };
  }
}
