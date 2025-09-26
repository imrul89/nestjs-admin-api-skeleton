import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Query
} from '@nestjs/common';
import { JwtAuthGuard } from '@modules/auth/guards/jwt-auth.guard';
import { PermissionDto } from '@modules/permissions/dto/permission.dto';
import { PermissionQueryParamsDto } from './dto/permission.dto';
import { PermissionsService } from './permissions.service';

@UseGuards(JwtAuthGuard)
@Controller('permissions')
export class PermissionsController {
  constructor(private readonly permissionsService: PermissionsService) {
  }
  
  @Post()
  @UsePipes(ValidationPipe)
  create(@Body() permissionDto: PermissionDto) {
    return this.permissionsService.create(permissionDto);
  }
  
  @Get()
  findAll(@Query() queryParams: PermissionQueryParamsDto) {
    return this.permissionsService.findAll(queryParams);
  }
  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.permissionsService.findOne(+id);
  }
  
  @Patch(':id')
  @UsePipes(ValidationPipe)
  update(
    @Body() permissionDto: PermissionDto
  ) {
    return this.permissionsService.update(permissionDto);
  }
}