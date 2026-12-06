import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../common/auth.guard.js';
import { createGameDto } from './dto/create.game.dto.js';
import { updategameDto } from './dto/update.game.dto.js';
import { GameService } from './game.service.js';


@Controller('game')
export class GameController {
  constructor(private readonly service: GameService) { }
  @Get("games")
  getAllGames() {
    return this.service.getGame()
  }
  @Get(":id")
  getOneGame(@Param("id", ParseIntPipe) id: number) {
    return this.service.getOneGame(id)
  }
  @UseGuards(AuthGuard)
  @Put(':id')
  putgame(@Param("id", ParseIntPipe) id: number,
    @Body() data: updategameDto) {
    console.log(data)
    return this.service.putGame(id, data)

  }
  @UseGuards(AuthGuard)
  @Post('post')
  PostGame(@Body() body: createGameDto) {
    return this.service.postGame(body)
  }
  @UseGuards(AuthGuard)
  @Delete(":id")
  deleteGame(@Param("id", ParseIntPipe) id: number) {
    return this.service.deleteGame(id)
  }

}
