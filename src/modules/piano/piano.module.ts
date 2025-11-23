import { Module } from '@nestjs/common';
import { PianoController } from './controller/piano.controller';
import { PianoService } from './piano.service';

@Module({
  controllers: [PianoController],
  providers: [PianoService],
})
export class PianoModule {}
