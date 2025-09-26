import { Injectable } from '@nestjs/common';
import {
  ValidationArguments,
  ValidatorConstraintInterface,
  ValidatorConstraint
} from 'class-validator';
import { EntityManager } from 'typeorm';

class IsUniqueInterface {
  tableName: string;
  column: string;
  message?: (args: ValidationArguments) => string;
}

@Injectable()
@ValidatorConstraint({ name: 'IsUniqueConstraint', async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {
  constructor(
    private readonly entityManager: EntityManager
  ) {}
  
  async validate(
    value: any,
    args?: ValidationArguments
  ): Promise<boolean> {
    if (!args?.object || !args.constraints?.[0]) {
      return false;
    }
    
    const id = (args.object as Record<string, any>)['id'] || null;
    const { tableName, column } = args.constraints[0] as IsUniqueInterface;
    
    const dataExist = await this.entityManager.getRepository(tableName)
      .createQueryBuilder(tableName)
      .where({ [column]: value })
      .andWhere(id ? `${tableName}.id != ${id}` : '1 = 1', { id })
      .getExists();
    
    return !dataExist;
  }
  
  defaultMessage(validationArguments?: ValidationArguments): string {
    if (!validationArguments) {
      return 'Validation failed';
    }
    
    const field: string = validationArguments.property;
    const value: unknown = validationArguments.value;
    
    const constraints = validationArguments.constraints?.[0] as IsUniqueInterface;
    
    if (constraints?.message && typeof constraints.message === 'function') {
      return constraints.message(validationArguments);
    }
    
    return `The ${field} ${String(value)} is already exist`;
  }
}