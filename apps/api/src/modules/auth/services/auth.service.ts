import { Injectable, UnauthorizedException } from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

import { PrismaService } from '../../../database/prisma.service';

import { comparePassword } from '../../../common/utils/password';

import { LoginDto } from '../dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,

    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },

      include: {
        memberships: {
          include: {
            restaurant: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (!user.is_active) {
      throw new UnauthorizedException('User is inactive');
    }

    const passwordValid = await comparePassword(
      dto.password,
      user.password_hash,
    );

    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const membership = user.memberships[0];

    if (!membership) {
      throw new UnauthorizedException('No restaurant membership found');
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id,

      restaurant_id: membership.restaurant_id,

      membership_id: membership.id,

      role: membership.role,
    });

    return {
      access_token: accessToken,

      user: {
        id: user.id,

        email: user.email,

        full_name: user.full_name,

        role: membership.role,
      },

      restaurant: {
        id: membership.restaurant.id,

        name: membership.restaurant.name,
      },
    };
  }
}
