import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/database/database.module.js';
import { UserModule } from './module/user/user.module.js';
import { AuthModule } from './module/auth/auth.module.js';
import { GameController } from './module/game/game.controller.js';
import { GameModule } from './module/game/game.module.js';
import { JwtModule } from './config/jwt/jwt.module.js';


@Module({
  imports: [DatabaseModule, UserModule, AuthModule, GameModule, JwtModule],
  controllers: [],

})
export class AppModule { }
