import { Injectable } from '@nestjs/common';
import { PianoProps } from './domain/Piano';
import { PianoCreateDto } from './controller/in/create.dto';

@Injectable()
export class PianoService {
  private readonly pianos: PianoProps[] = [];

  create(pianoDto: PianoCreateDto): void {
    const piano: PianoProps = {
      name: pianoDto.name,
      brand: pianoDto.brand,
      price: pianoDto.price,
    };

    this.pianos.push(piano);
  }

  findAll(brand?: string): PianoProps[] {
    if (brand) {
      return this.pianos.filter((piano) => piano.brand === brand);
    }
    return this.pianos;
  }
}
