import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserRole } from '@modules/roles/entities/user-role.entity';
import { User } from '@modules/users/entities/user.entity';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, UserRole])
  ],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
