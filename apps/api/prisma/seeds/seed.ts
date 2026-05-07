import 'dotenv/config';

import bcrypt from 'bcrypt';

import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient, Role } from '@prisma/client';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  const existingRestaurant = await prisma.restaurant.findFirst();

  if (existingRestaurant) {
    console.log('Seed already exists');

    return;
  }

  const restaurant = await prisma.restaurant.create({
    data: {
      name: 'Culinara Demo Restaurant',
    },
  });

  const passwordHash = await bcrypt.hash('admin123', 10);

  const user = await prisma.user.create({
    data: {
      email: 'admin@culinara.com',

      full_name: 'Super Admin',

      password_hash: passwordHash,
    },
  });

  await prisma.restaurantMembership.create({
    data: {
      role: Role.SUPER_ADMIN,

      restaurant_id: restaurant.id,

      user_id: user.id,
    },
  });

  console.log('Seed completed');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
