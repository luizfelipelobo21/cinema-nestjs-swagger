import { PrismaService } from '../prisma/prisma.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
export declare class IngressoService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createIngressoDto: CreateIngressoDto): Promise<{
        sessao: {
            id: number;
            filmeId: number;
            salaId: number;
            dataHorario: Date;
            valorIngresso: number;
        };
    } & {
        id: number;
        sessaoId: number;
        tipo: string;
        valorPago: number;
        pedidoId: number | null;
    }>;
    findAll(): Promise<({
        sessao: {
            filme: {
                titulo: string;
                genero: string;
                duracao: number;
                classificacaoEtaria: number;
                id: number;
            };
        } & {
            id: number;
            filmeId: number;
            salaId: number;
            dataHorario: Date;
            valorIngresso: number;
        };
    } & {
        id: number;
        sessaoId: number;
        tipo: string;
        valorPago: number;
        pedidoId: number | null;
    })[]>;
    findOne(id: number): Promise<{
        sessao: {
            id: number;
            filmeId: number;
            salaId: number;
            dataHorario: Date;
            valorIngresso: number;
        };
    } & {
        id: number;
        sessaoId: number;
        tipo: string;
        valorPago: number;
        pedidoId: number | null;
    }>;
}
