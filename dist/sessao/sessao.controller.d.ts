import { SessaoService } from './sessao.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
export declare class SessaoController {
    private readonly sessaoService;
    constructor(sessaoService: SessaoService);
    create(createSessaoDto: CreateSessaoDto): Promise<{
        filme: {
            titulo: string;
            genero: string;
            duracao: number;
            classificacaoEtaria: number;
            id: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    }>;
    findAll(): Promise<({
        filme: {
            titulo: string;
            genero: string;
            duracao: number;
            classificacaoEtaria: number;
            id: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    })[]>;
    findOne(id: number): Promise<{
        filme: {
            titulo: string;
            genero: string;
            duracao: number;
            classificacaoEtaria: number;
            id: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    }>;
    update(id: number, updateSessaoDto: any): Promise<{
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    }>;
}
