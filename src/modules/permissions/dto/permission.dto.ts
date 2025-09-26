import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { PrimaryGeneratedColumn } from 'typeorm';
import { DefaultQueryParamDto } from '@shared/dto/utils.dto';

export class PermissionQueryParamsDto extends DefaultQueryParamDto {
  @IsOptional()
  @IsString()
  search?: string;
}

export class PermissionDto {
  @PrimaryGeneratedColumn()
  id: number;
  
  @IsNotEmpty()
  @IsString()
  name: string;
  
  @IsOptional()
  @IsString()
  description?: string;
}