import { PrismaService } from '../prisma/prisma.service';
import { CreateSnackDto } from './dto/create-snack.dto';
export declare class SnackService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
    update(id: number, updateSnackDto: any): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
    remove(id: number): Promise<{
        id: number;
        nome: string;
        preco: number;
    }>;
}
