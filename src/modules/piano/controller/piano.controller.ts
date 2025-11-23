import {
  Body,
  Controller,
  Delete,
  Get,
  Header,
  HttpCode,
  Param,
  Post,
  Put,
  Query,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { PianoCreateDto } from './in/create.dto';
import { PianoService } from '../piano.service';
import { PianoProps } from '../domain/Piano';

@Controller('/pianos')
export class PianoController {
  constructor(private readonly pianoService: PianoService) {}

  @Get('/all')
  @Header('Cache-Control', 'no-store')
  async getAll(@Query('brand') brand: string): Promise<PianoProps[]> {
    console.log('Fetching all Pianos');
    console.log('Filtering by brand:', brand);
    return this.pianoService.findAll(brand);
  }

  @Get('/:id')
  async getById(@Param('id') id: string): Promise<string> {
    console.log('Received Request Object:', id);
    const PianoId = id;
    console.log('Fetching Piano with ID:', PianoId);
    return `Piano with ID: ${PianoId}`;
  }

  @Post('/add')
  @HttpCode(201)
  async create(@Body() create: PianoCreateDto): Promise<void> {
    console.log('Creating a new Piano with the following details:');
    console.log(
      `Add Piano ${create.name}, Brand: ${create.brand}, Price: ${create.price}`,
    );

    this.pianoService.create(create);
  }

  @Put('/update/:id')
  async update(
    @Param('id') id: string,
    @Body() update: PianoCreateDto,
  ): Promise<string> {
    console.log(`Updating Piano with ID: ${id}`);
    console.log(
      `New details - Name: ${update.name}, Brand: ${update.brand}, Price: ${update.price}`,
    );
    return `Piano with ID: ${id} updated successfully with new details ${JSON.stringify(update)}`;
  }

  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<string> {
    console.log(`Deleting Piano with ID: ${id}`);
    return `Piano with ID: ${id} deleted successfully`;
  }
}
