import { Role } from '@prisma/client';

export type JwtPayload = {
  sub: string;

  restaurant_id: string;

  membership_id: string;

  role: Role;
};
