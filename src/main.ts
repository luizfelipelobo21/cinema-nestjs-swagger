import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // A interface estática em React agora é servida automaticamente pelo ServeStaticModule
  const publicPath = join(__dirname, '..', 'public');
  console.log('Public UI enabled at / (serving main React App from ' + publicPath + ')');

  // Ativando validação global de DTOs para transformar tipos simples em instâncias e barrar payloads espúrios
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Remove campos que não estão no DTO
      forbidNonWhitelisted: true, // Bloqueia requisição com campos não mapeados
      transform: true, // Transforma parâmetros da request em objetos DTO ou números
    }),
  );

  // Configuração interativa do Swagger para a documentação da API
  const config = new DocumentBuilder()
    .setTitle('Cinema API')
    .setDescription('API RESTful para gerenciamento de sessoes, ingressos, pedidos e combos de cinema')
    .setVersion('1.0')
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // O Swagger será aberto na url: http://localhost:3000/api

  // Habilita requisições de outras origens (CORS) para desenvolvimento do Frontend
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
