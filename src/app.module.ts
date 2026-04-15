import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { FilmeModule } from './filme/filme.module';
import { SalaModule } from './sala/sala.module';
import { SessaoModule } from './sessao/sessao.module';
import { IngressoModule } from './ingresso/ingresso.module';
import { PedidoModule } from './pedido/pedido.module';
import { SnackModule } from './snack/snack.module';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
      exclude: ['/api/(.*)', '/filme(.*)', '/sala(.*)', '/sessao(.*)', '/snack(.*)', '/ingresso(.*)', '/pedido(.*)'],
    }),
    PrismaModule, 
    FilmeModule, 
    SalaModule, 
    SessaoModule, 
    IngressoModule, 
    PedidoModule, 
    SnackModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
