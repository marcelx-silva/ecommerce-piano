import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PianoModule } from './modules/piano/piano.module';
import { SequelizeModule } from '@nestjs/sequelize';
import { sequelizeMariaDBModuleOptions } from './config/database/sequelize.mariadb.module';

@Module({
  imports: [
    PianoModule,
    SequelizeModule.forRoot({
      ...sequelizeMariaDBModuleOptions,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
