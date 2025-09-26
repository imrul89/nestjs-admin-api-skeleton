import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { AuthDto } from '@modules/auth/dto/auth.dto';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}
  
  @Post('login')
  async login(@Body() authDto: AuthDto) {
    const user = await this.authService.validateUser(authDto.username, authDto.password);
    
    if (!user) {
      throw new HttpException(['Username and password doesn\'t match.'], HttpStatus.UNAUTHORIZED);
    }
    
    return this.authService.login(user);
  }
  
  @Post('refresh-token')
  refreshToken(@Body('refresh_token') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }
  
}
