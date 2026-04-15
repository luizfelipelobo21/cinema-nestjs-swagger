import { SalaService } from './sala.service';
import { CreateSalaDto } from './dto/create-sala.dto';
export declare class SalaController {
    private readonly salaService;
    constructor(salaService: SalaService);
    create(createSalaDto: CreateSalaDto): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
    findAll(): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }[]>;
    findOne(id: number): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
    update(id: number, updateSalaDto: any): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        numero: number;
        capacidade: number;
    }>;
}
