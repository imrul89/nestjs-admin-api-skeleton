import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { JwtStrategy } from '@modules/auth/strategies/jwt.strategy';
import { RefreshTokenJwtStrategy } from '@modules/auth/strategies/refresh-token.jwt.strategy';
import { User } from '@modules/users/entities/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

@Module({
  imports: [
    PassportModule,
    TypeOrmModule.forFeature([
      User
    ])
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
    RefreshTokenJwtStrategy
  ],
})
export class AuthModule {}
