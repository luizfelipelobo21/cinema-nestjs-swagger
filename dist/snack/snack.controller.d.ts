import { SnackService } from './snack.service';
import { CreateSnackDto } from './dto/create-snack.dto';
export declare class SnackController {
    private readonly snackService;
    constructor(snackService: SnackService);
    create(createSnackDto: CreateSnackDto): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
    findAll(): Promise<{
        id: number;
        nome: string;
        preco: number;
    }[]>;
    findOne(id: string): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
    update(id: string, updateSnackDto: any): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
    remove(id: string): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
}
