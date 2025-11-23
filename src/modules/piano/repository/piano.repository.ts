import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ModelStatic } from 'sequelize';
import { PianoModel } from '../infra/PianoModel';

@Injectable()
export class PianoRepository {
  // Repository methods would go here
  constructor(
    @InjectModel(PianoModel) private pianoModel: ModelStatic<PianoModel>,
  ) {}

  async create(pianoData: {
    name: string;
    brand: string;
    price: number;
  }): Promise<PianoModel> {
    const piano = await this.pianoModel.create(pianoData);
    return piano;
  }

  async findAll(brand?: string): Promise<PianoModel[]> {
    if (brand) {
      return this.pianoModel.findAll({ where: { brand } });
    }
    return this.pianoModel.findAll();
  }
}
