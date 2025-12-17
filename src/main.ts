import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // traer solo los datos del Dto
      forbidNonWhitelisted: true, //validar que no me envíe solo los datos del Dto
      transformOptions: {
        exposeUnsetFields: false, //excluye los campos undefined que no son enviados
      },
    }),
  );
  
  await app.listen(process.env.PORT ?? 3000);
  
}
bootstrap();
