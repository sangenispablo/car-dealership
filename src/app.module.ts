import { Module } from '@nestjs/common';

import { CarsModule } from './cars/cars.module';
import { ModelsModule } from './models/models.module';
import { SeedModule } from './seed/seed.module';

@Module({
  imports: [CarsModule, ModelsModule, SeedModule],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule {}
