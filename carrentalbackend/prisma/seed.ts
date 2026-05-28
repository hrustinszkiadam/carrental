import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { faker } from '@faker-js/faker';

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(process.env['DATABASE_URL'] as string),
});

async function main() {
  const cars = await prisma.car.findMany();
  await Promise.all(
    Array.from({ length: 15 }, (_, i) => i + 1).map((id) => {
      const randomCar = faker.helpers.arrayElement(cars);
      const start_date = faker.date.recent({
        days: 14,
      });
      const end_date = new Date();
      end_date.setDate(start_date.getDate() + 7);

      return prisma.rental.upsert({
        where: { id },
        create: {
          car_id: randomCar.id,
          start_date,
          end_date,
        },
        update: {
          car_id: randomCar.id,
          start_date,
          end_date,
        },
      });
    }),
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
