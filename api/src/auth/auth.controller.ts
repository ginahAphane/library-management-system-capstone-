import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}
  @Post('login') login(@Body() dto: any) { return this.service.login(dto); }
  @Post('register') register(@Body() dto: any) { return this.service.register(dto); }
}