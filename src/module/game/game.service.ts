import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../config/database/database.service.js';
import { createGameDto } from './dto/create.game.dto.js';
import { updategameDto } from './dto/update.game.dto.js';

@Injectable()
export class GameService {
  constructor(private readonly prisma: DatabaseService) { }
  getGame() {
    const data = this.prisma.game.findMany({})
    return data
  }
  getOneGame(id: number) {
    this.prisma.game.findFirst({ where: { id } })

  }
  async postGame(data: createGameDto) {
    const { photo, name, gameLink } = data;

    return await this.prisma.game.create({
      data: {
        photo,
        name,
        gameLink,
      },
    });
  }
  async putGame(id: number, data: updategameDto) {
    const { photo, name, gameLink } = data
    return await this.prisma.game.update({
      where: { id },
      data: {
        photo,
        name,
        gameLink
      }
    })
  }
  async deleteGame(id: number) {
    this.prisma.game.delete({ where: { id } })
    return "game ochirilid"
  }
}
