import { v4 as uuid } from 'uuid';

import { Model } from '../../models/entities/model.entity';

export const MODELS_SEED: Model[] = [
  {
    id: uuid(),
    name: 'Toyota',
    createdAt: new Date().getTime(),
    updatedAt: new Date().getTime(),
  },
  {
    id: uuid(),
    name: 'Honda',
    createdAt: new Date().getTime(),
    updatedAt: new Date().getTime(),
  },
  {
    id: uuid(),
    name: 'Ford',
    createdAt: new Date().getTime(),
    updatedAt: new Date().getTime(),
  },
  {
    id: uuid(),
    name: 'Chevrolet',
    createdAt: new Date().getTime(),
    updatedAt: new Date().getTime(),
  },
  {
    id: uuid(),
    name: 'Nissan',
    createdAt: new Date().getTime(),
    updatedAt: new Date().getTime(),
  },
];
