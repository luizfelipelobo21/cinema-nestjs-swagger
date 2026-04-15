import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';

@Injectable()
export class IngressoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createIngressoDto: CreateIngressoDto) {
    // Relacionamento necessário: Precisamos achar a Sessão e também incluir as informações da Sala associada
    const sessao = await this.prisma.sessao.findUnique({
      where: { id: createIngressoDto.sessaoId },
      include: { sala: true }
    });

    if (!sessao) throw new NotFoundException('Sessão informada não existe.');

    // ==========================================
    // REGRA DE NEGÓCIO: Controle de Capacidade (Ingresso)
    // Permitir a venda apenas se a quantidade total vendida for menor que a capacidade da sala.
    // ==========================================
    const ingressosVendidos = await this.prisma.ingresso.count({
      where: { sessaoId: sessao.id }
    });

    if (ingressosVendidos >= sessao.sala.capacidade) {
      // Se a contagem de ingressos no banco para esta sessão já atingiu a capacidade, barramos
      throw new ConflictException(`Capacidade esgotada. A sala tem limite de ${sessao.sala.capacidade} lugares.`);
    }

    return this.prisma.ingresso.create({
      data: createIngressoDto,
      include: { sessao: true }
    });
  }

  async findAll() {
    return this.prisma.ingresso.findMany({
      include: { sessao: { include: { filme: true } } }
    });
  }

  async findOne(id: number) {
    const ingresso = await this.prisma.ingresso.findUnique({
      where: { id },
      include: { sessao: true }
    });

    if (!ingresso) throw new NotFoundException('Ingresso não encontrado.');
    return ingresso;
  }
}
