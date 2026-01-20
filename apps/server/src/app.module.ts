import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';

import { AppController } from './app.controller';
import { BreweryController } from './brewery/brewery.controller';

import { AppService } from './app.service';
import { BreweryService } from './brewery/brewery.service';

@Module({
  imports: [HttpModule],
  controllers: [AppController, BreweryController],
  providers: [AppService, BreweryService],
})
export class AppModule {}
