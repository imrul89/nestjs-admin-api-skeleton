import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import bcryptjs from 'bcryptjs';
import { Repository } from 'typeorm';
import { JwtPayload } from '@modules/auth/interfaces/jwt-payload.interface';
import { User } from '@modules/users/entities/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    @InjectRepository(User)
    private userRepository: Repository<User>
  ) {}
  
  async validateUser(username: string, password: string): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { username },
      relations: ['roles', 'roles.permissions']
    });
    
    if (user && (await bcryptjs.compare(password, user.password))) {
      return user;
    }
    
    return null;
  }
  
  login(user: User) {
    const payload = {
      id: user.id,
      username: user.username,
      permissions: Array.from(new Set(user?.roles.flatMap(
        role => role.permissions.map(permission => permission.name)
      )))
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '5h' })
    };
  }
  
  refreshToken(refreshToken: string) {
    try {
      const payload = this.jwtService.verify<JwtPayload>(refreshToken);
      
      const newPayload = {
        id: payload.id,
        username: payload.username,
        permissions: payload.permissions
      };
      
      return {
        access_token: this.jwtService.sign(newPayload),
        refresh_token: this.jwtService.sign(newPayload, { expiresIn: '5h' })
      };
    } catch {
      throw new HttpException(['Invalid refresh token'], HttpStatus.FORBIDDEN);
    }
  }
}