import { Injectable } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { PrismaService } from '../prisma.service';
import { Car } from 'generated/prisma/client';

@Injectable()
export class CarsService {
  constructor(private readonly db: PrismaService) {}

  findAll() {
    return this.db.car.findMany({
      omit: {
        created_at: true,
        updated_at: true,
      },
    });
  }

  findOne(id: number) {
    return this.db.car.findUnique({
      where: { id },
      include: {
        rentals: true,
      },
    });
  }

  create(createCarDto: CreateCarDto) {
    return this.db.car.create({
      data: createCarDto,
      omit: {
        created_at: true,
        updated_at: true,
      },
    });
  }

  createRental(car: Car) {
    const start_date = new Date();
    const end_date = new Date();
    end_date.setDate(start_date.getDate() + 7);

    return this.db.rental.create({
      data: {
        car_id: car.id,
        start_date,
        end_date,
      },
    });
  }
}
