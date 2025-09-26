import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
  UsePipes,
  ValidationPipe, Query
} from '@nestjs/common';
import { JwtAuthGuard } from '@modules/auth/guards/jwt-auth.guard';
import { RoleDto, RoleQueryParamsDto } from './dto/role.dto';
import { RolesService } from './roles.service';

@UseGuards(JwtAuthGuard)
@Controller('roles')
export class RolesController {
  constructor(
    private readonly rolesService: RolesService
  ) {}
  
  @Post()
  @UsePipes(ValidationPipe)
  create(
    @Body() roleDto: RoleDto
  ) {
    return this.rolesService.create(roleDto);
  }
  
  @Patch()
  @UsePipes(ValidationPipe)
  update(
    @Body() roleDto: RoleDto
  ) {
    return this.rolesService.update(roleDto);
  }
  
  @Get()
  findAll(
    @Query() queryParams: RoleQueryParamsDto
  ) {
    return this.rolesService.findAll(queryParams);
  }
  
  @Get(':id/permissions')
  getPermissions(
    @Param('id') roleId: number,
  ) {
    return this.rolesService.getPermissions(roleId);
  }
  
  @Post(':id/permissions')
  savePermissions(
    @Param('id') roleId: number,
    @Body() permission_ids: number[]
  ) {
    return this.rolesService.savePermissions(roleId, permission_ids);
  }
  
  @Get('options')
  roleList() {
    return this.rolesService.findOptions();
  }
  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rolesService.findOne(+id);
  }
  
}