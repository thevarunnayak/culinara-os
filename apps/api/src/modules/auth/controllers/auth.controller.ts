import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';

import { Role } from '@prisma/client';

import { CurrentUser } from '../../../common/decorators/current-user.decorator';

import { Roles } from '../../../common/decorators/roles.decorator';

import { loginSchema } from '../dto/login.dto';

import type { LoginDto } from '../dto/login.dto';

import { JwtAuthGuard } from '../guards/jwt-auth.guard';

import { RolesGuard } from '../guards/roles.guard';

import { AuthService } from '../services/auth.service';

import type { JwtPayload } from '../types/jwt-payload.type';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: LoginDto) {
    const dto = loginSchema.parse(body);

    return this.authService.login(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  getCurrentUser(@CurrentUser() user: JwtPayload) {
    return user;
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.ADMIN)
  @Get('admin-test')
  adminTest() {
    return {
      message: 'Admin route accessed successfully',
    };
  }
}
