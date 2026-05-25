import { v4 as uuid } from 'uuid';
import { Injectable, NotFoundException } from '@nestjs/common';

import { CreateModelDto } from './dto/create-model.dto';
import { UpdateModelDto } from './dto/update-model.dto';

import { Model } from './entities/model.entity';

@Injectable()
export class ModelsService {
  private models: Model[] = [];

  create(createModelDto: CreateModelDto) {
    const newModel: Model = new Model(
      uuid(),
      createModelDto.name,
      new Date().getTime(),
      new Date().getTime(),
    );
    this.models.push(newModel);
    return newModel;
  }

  findAll() {
    return this.models;
  }

  findOne(id: string) {
    const model = this.models.find((model) => model.id === id);
    if (!model) {
      throw new NotFoundException(`Model with id ${id} not found`);
    }
    return model;
  }

  update(id: string, updateModelDto: UpdateModelDto) {
    const modelIndex = this.models.findIndex((model) => model.id === id);
    if (modelIndex === -1) {
      throw new NotFoundException(`Model with id ${id} not found`);
    }
    this.models[modelIndex] = new Model(
      this.models[modelIndex].id,
      updateModelDto.name || this.models[modelIndex].name,
      this.models[modelIndex].createdAt,
      new Date().getTime(),
    );
    return this.models[modelIndex];
  }

  remove(id: string) {
    const modelIndex = this.models.findIndex((model) => model.id === id);
    if (modelIndex === -1) {
      return undefined;
    }
    return this.models.splice(modelIndex, 1)[0];
  }

  fillModelsWithSeedData(models: Model[]) {
    this.models = models;
  }
}
