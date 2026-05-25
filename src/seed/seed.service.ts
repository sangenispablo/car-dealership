import { Injectable } from '@nestjs/common';

import { CarsService } from '../cars/cars.service';
import { ModelsService } from '../models/models.service';

import { CARS_SEED } from './data/cars.seed';
import { MODELS_SEED } from './data/models.seed';

@Injectable()
export class SeedService {
  constructor(
    private readonly carsService: CarsService,
    private readonly modelsService: ModelsService,
  ) {}

  populateDB() {
    this.carsService.fillCarsWithSeedData(CARS_SEED);
    this.modelsService.fillModelsWithSeedData(MODELS_SEED);
    return { message: 'Database populated with seed data.' };
  }
}
