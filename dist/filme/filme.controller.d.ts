import { FilmeService } from './filme.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
export declare class FilmeController {
    private readonly filmeService;
    constructor(filmeService: FilmeService);
    create(createFilmeDto: CreateFilmeDto): Promise<{
        titulo: string;
        genero: string;
        duracao: number;
        classificacaoEtaria: number;
        id: number;
    }>;
    findAll(): Promise<{
        titulo: string;
        genero: string;
        duracao: number;
        classificacaoEtaria: number;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        titulo: string;
        genero: string;
        duracao: number;
        classificacaoEtaria: number;
        id: number;
    }>;
    update(id: number, updateFilmeDto: any): Promise<{
        titulo: string;
        genero: string;
        duracao: number;
        classificacaoEtaria: number;
        id: number;
    }>;
    remove(id: number): Promise<{
        titulo: string;
        genero: string;
        duracao: number;
        classificacaoEtaria: number;
        id: number;
    }>;
}
