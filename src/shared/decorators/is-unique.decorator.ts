import { registerDecorator, ValidationOptions } from 'class-validator';
import { IsUniqueConstraint } from '@shared/validators/is-unique-constraint';

export type IsUniqueInterface = {
  tableName: string,
  column: string,
  message?: string | ((args: any) => string)
}

export function isUnique(options: IsUniqueInterface, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isUnique',
      target: object.constructor,
      propertyName: propertyName,
      options: {
        ...validationOptions,
        message: options?.message,
      },
      constraints: [options],
      validator: IsUniqueConstraint
    });
  };
}