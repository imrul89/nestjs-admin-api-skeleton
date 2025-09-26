import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  UsePipes,
  ValidationPipe
} from '@nestjs/common';
import { JwtAuthGuard } from '@modules/auth/guards/jwt-auth.guard';
import { RolesGuard } from '@modules/auth/guards/roles.guard';
import { Permissions } from '@shared/decorators/permissions.decorator';
import { RequestUser, RequestUserId } from '@shared/decorators/request.user.decorator';
import {
  AuthUserDto,
  CreateUserDto,
  UpdateUserDto,
  UserQueryParamsDto
} from './dto/user.dto';
import { UsersService } from './users.service';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService
  ) {}
  
  @Get('user-details')
  async getDetails(
    @RequestUser() requestUser: AuthUserDto
  ) {
    const user = await this.usersService.findOne(requestUser.id);
    user.permissions = requestUser.permissions;
    
    return user;
  }
  
  @Get()
  @Permissions('user.read')
  findAll(
    @Query() queryParams: UserQueryParamsDto
  ) {
    return this.usersService.findAll(queryParams);
  }
  
  @Post()
  @Permissions('user.create')
  @UsePipes(ValidationPipe)
  async create(
    @RequestUserId() userId: number,
    @Body() createUserDto: CreateUserDto
  ) {
    return await this.usersService.create(userId, createUserDto);
  }
  
  @Patch()
  @Permissions('user.update')
  @UsePipes(ValidationPipe)
  update(
    @RequestUserId() userId: number,
    @Body() updateUserDto: UpdateUserDto
  ) {
    return this.usersService.update(userId, updateUserDto);
  }
  
  @Get(':id')
  @Permissions('user.read')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }
  
  @Delete(':id')
  @Permissions('user.delete')
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
