import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';

@Controller('cars')
export class CarsController {
  constructor(private readonly carsService: CarsService) {}

  @Get()
  async findAll() {
    return await this.carsService.findAll();
  }

  @Post()
  async create(@Body() createCarDto: CreateCarDto) {
    return await this.carsService.create(createCarDto);
  }

  @Post(':id/rent')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const car = await this.carsService.findOne(id);

    if (!car) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }

    const now = new Date();
    if (car.rentals.some((r) => r.end_date.getTime() > now.getTime())) {
      throw new ConflictException('This car is already rented');
    }

    return await this.carsService.createRental(car);
  }
}
