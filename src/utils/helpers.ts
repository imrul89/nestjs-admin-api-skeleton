import dayjs from 'dayjs';
import { SelectQueryBuilder } from 'typeorm';
import { DEFAULT_DATE_FORMAT, DEFAULT_DATE_TIME_FORMAT } from '@utils/constants';

export const applySorting = (queryBuilder: SelectQueryBuilder<any>, sort: string, prefix: string) => {
  const orderBy = sort.startsWith('-') ? 'DESC' : 'ASC';
  const sortBy = sort.startsWith('-') ? sort.slice(1) : sort;
  
  queryBuilder.orderBy(`${prefix}.${sortBy}`, orderBy);
  return queryBuilder;
};

export const applyPagination = (queryBuilder: SelectQueryBuilder<any>, page: number, limit: number) => {
  return queryBuilder
  .skip((page - 1) * limit)
  .take(limit);
};

export const getCurrentDate = () => {
  return dayjs().format(DEFAULT_DATE_FORMAT);
};

export const getCurrentDateTime = () => {
  return dayjs().format(DEFAULT_DATE_TIME_FORMAT);
};

export const convertToDefaultDateFormat = (date: string) => {
  return dayjs(date).format(DEFAULT_DATE_FORMAT);
};