import { Transform } from 'class-transformer';
import { DEFAULT_PAGE_NUMBER, DEFAULT_PAGE_SIZE } from '@utils/constants';

export class DefaultQueryParamDto {
  @Transform(({ value }) => parseInt(value, 10))
  page: number = DEFAULT_PAGE_NUMBER;
  
  @Transform(({ value }) => parseInt(value, 10))
  limit: number = DEFAULT_PAGE_SIZE;
  
  @Transform(({ value }) => value as string)
  sort: string = '-id';
}