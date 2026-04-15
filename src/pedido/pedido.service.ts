import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPedidoDto: CreatePedidoDto) {
    const ingressos = await this.prisma.ingresso.findMany({
      where: { id: { in: createPedidoDto.ingressosIds } }
    });

    const snacks = await this.prisma.snack.findMany({
      where: { id: { in: createPedidoDto.snacksIds } }
    });

    if (ingressos.length !== createPedidoDto.ingressosIds.length) {
      throw new NotFoundException('Algum Ingresso listado não foi encontrado no banco.');
    }
    if (snacks.length !== createPedidoDto.snacksIds.length) {
      throw new NotFoundException('Algum Snack listado não foi encontrado no banco.');
    }

    let valorCalculado = 0;
    
    for (const ingresso of ingressos) {
      valorCalculado += ingresso.valorPago;
    }

    for (const snack of snacks) {
      valorCalculado += snack.preco;
    }

    return this.prisma.pedido.create({
      data: {
        valorTotal: valorCalculado,
        ingressos: {
          connect: createPedidoDto.ingressosIds.map(id => ({ id }))
        },
        snacks: {
          connect: createPedidoDto.snacksIds.map(id => ({ id }))
        }
      },
      include: {
        ingressos: true,
        snacks: true
      }
    });
  }

  async findAll() {
    return this.prisma.pedido.findMany({
      include: { ingressos: true, snacks: true }
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: { ingressos: true, snacks: true }
    });

    if (!pedido) throw new NotFoundException('Pedido não processado/encontrado');
    return pedido;
  }
}
