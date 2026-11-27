import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ //app.useglobalpips biz yozgan validatsiyasni tekshirish uchun
    whitelist: true, // biz yozgan dto boyicha tekshiradi
    forbidNonWhitelisted: true // biz soragan malumot bolmasa yoki type togri kelmasa yoki kop malumot bolsa xato qaytari
  }))
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
