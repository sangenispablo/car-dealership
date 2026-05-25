import { Module } from '@nestjs/common';

import { SeedService } from './seed.service';
import { SeedController } from './seed.controller';
import { CarsModule } from '../cars/cars.module';
import { ModelsModule } from '../models/models.module';

@Module({
  imports: [CarsModule, ModelsModule],
  controllers: [SeedController],
  providers: [SeedService],
})
export class SeedModule {}
