import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AuthService } from './auth.service';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

@MessagePattern({ cmd: 'register-user' })
register(@Payload() dto: RegisterDto) {
  return this.authService.register(dto);
}

@MessagePattern({ cmd: 'login-user' })
login(@Payload() dto: LoginDto) {
  return this.authService.validate(dto);
}

}
