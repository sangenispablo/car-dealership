import { v4 as uuid } from 'uuid';
import { Injectable, NotFoundException } from '@nestjs/common';

import { Car } from './interfaces/car.interface';

@Injectable()
export class CarsService {
  private cars: Car[] = [];

  getAllCars() {
    return this.cars;
  }

  getCarById(id: string) {
    const car = this.cars.find((car) => car.id === id);
    if (!car) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }
    return car;
  }

  createCar(payload: { make: string; model: string; year: number }) {
    const newCar = { id: uuid(), ...payload };
    this.cars.push(newCar);
    return { message: 'Car created successfully.' };
  }

  updateCar(
    id: string,
    payload: { make?: string; model?: string; year?: number },
  ) {
    const carIndex = this.cars.findIndex((car) => car.id === id);
    if (carIndex === -1) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }
    this.cars[carIndex] = { ...this.cars[carIndex], ...payload };
    return { message: 'Car updated successfully.' };
  }

  deleteCar(id: string) {
    const carIndex = this.cars.findIndex((car) => car.id === id);
    if (carIndex === -1) {
      throw new NotFoundException(`Car with id ${id} not found`);
    }
    this.cars.splice(carIndex, 1);
    return { message: 'Car deleted successfully.' };
  }

  fillCarsWithSeedData(cars: Car[]) {
    this.cars = cars;
  }
}
