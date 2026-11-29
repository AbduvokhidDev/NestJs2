import { Module } from '@nestjs/common';
import { GameController } from './game.controller.js';
import { GameService } from './game.service.js';


@Module({
  providers: [GameService],
  controllers: [GameController]
})
export class GameModule { }
