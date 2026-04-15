import { IngressoService } from './ingresso.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';
export declare class IngressoController {
    private readonly ingressoService;
    constructor(ingressoService: IngressoService);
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
