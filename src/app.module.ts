import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/database/database.module.js';
import { UserModule } from './module/user/user.module.js';


@Module({
  imports: [DatabaseModule, UserModule],

})
export class AppModule { }
