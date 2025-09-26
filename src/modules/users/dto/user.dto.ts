import { PartialType } from '@nestjs/mapped-types';
import { ArrayMinSize, IsNotEmpty, IsNumber, IsOptional, IsString, MinLength } from 'class-validator';
import { PrimaryGeneratedColumn } from 'typeorm';
import { isUnique } from '@shared/decorators/is-unique.decorator';
import { DefaultQueryParamDto } from '@shared/dto/utils.dto';

export class UserQueryParamsDto extends DefaultQueryParamDto {
  @IsOptional()
  @IsString()
  search?: string;
}

export class CreateUserDto {
  @PrimaryGeneratedColumn()
  id: number;
  
  @IsNotEmpty()
  @IsString()
  name: string;
  
  @IsString()
  @MinLength(4, { message: 'Username must be have at least 4 characters' })
  @isUnique({ tableName: 'users', column: 'username' })
  username: string;
  
  @MinLength(4, { message: 'Password must be at least 4 characters' })
  password: string;
  
  @IsOptional()
  email: string;
  
  @IsNumber()
  status: number;
  
  @ArrayMinSize(1, { message: 'Role is a required field' })
  role_ids: number[];
}

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsNumber()
  id: number;
  
  @IsOptional()
  @IsString()
  @MinLength(4, { message: 'Username must be have at least 4 characters' })
  @isUnique({ tableName: 'users', column: 'username' })
  username: string;
  
  @IsOptional()
  @MinLength(4, { message: 'Password must be at least 4 characters' })
  password?: string;
}

export class AuthUserDto extends PartialType(CreateUserDto) {
  @IsNotEmpty()
  @IsNumber()
  id: number;
  
  @IsNotEmpty()
  permissions: string[];
}
