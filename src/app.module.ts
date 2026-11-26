import { Module } from '@nestjs/common';
import { DatabaseModule } from './config/database/database.module.js';


@Module({
  imports: [DatabaseModule],

})
export class AppModule { }
