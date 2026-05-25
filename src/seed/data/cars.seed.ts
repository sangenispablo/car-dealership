import { v4 as uuid } from 'uuid';

import { Car } from '../../cars/interfaces/car.interface';

export const CARS_SEED: Car[] = [
  { id: uuid(), make: 'Toyota', model: 'Camry', year: 2020 },
  { id: uuid(), make: 'Honda', model: 'Civic', year: 2019 },
  { id: uuid(), make: 'Ford', model: 'Mustang', year: 2021 },
];
