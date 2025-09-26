import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PrimaryGeneratedColumn } from 'typeorm';
import { DefaultQueryParamDto } from '@shared/dto/utils.dto';

export class RoleQueryParamsDto extends DefaultQueryParamDto {
  @IsOptional()
  @IsString()
  search?: string;
}

export class RoleDto {
  @PrimaryGeneratedColumn()
  id: number;
  
  @IsNotEmpty()
  @IsString()
  name: string;
  
  @IsOptional()
  @IsString()
  description?: string;
}