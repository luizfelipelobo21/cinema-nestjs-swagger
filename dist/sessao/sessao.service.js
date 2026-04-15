"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessaoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SessaoService = class SessaoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createSessaoDto) {
        const filme = await this.prisma.filme.findUnique({ where: { id: createSessaoDto.filmeId } });
        if (!filme)
            throw new common_1.NotFoundException('Filme não existe');
        const sala = await this.prisma.sala.findUnique({ where: { id: createSessaoDto.salaId } });
        if (!sala)
            throw new common_1.NotFoundException('Sala não existe');
        const novoInicio = new Date(createSessaoDto.dataHorario);
        const novoFim = new Date(novoInicio.getTime() + filme.duracao * 60000);
        const sessoesExistentes = await this.prisma.sessao.findMany({
            where: { salaId: sala.id },
            include: { filme: true }
        });
        for (const sessao of sessoesExistentes) {
            const inicioExistente = new Date(sessao.dataHorario);
            const fimExistente = new Date(inicioExistente.getTime() + sessao.filme.duracao * 60000);
            if (novoInicio < fimExistente && novoFim > inicioExistente) {
                throw new common_1.ConflictException('Horário sobrepõe com outra sessão já cadastrada nesta sala.');
            }
        }
        return this.prisma.sessao.create({
            data: createSessaoDto,
            include: {
                filme: true,
                sala: true,
            }
        });
    }
    async findAll() {
        return this.prisma.sessao.findMany({
            include: {
                filme: true,
                sala: true
            }
        });
    }
    async findOne(id) {
        const sessao = await this.prisma.sessao.findUnique({
            where: { id },
            include: { filme: true, sala: true }
        });
        if (!sessao)
            throw new common_1.NotFoundException('Sessão não encontrada');
        return sessao;
    }
    async update(id, updateSessaoDto) {
        const sessao = await this.prisma.sessao.findUnique({ where: { id } });
        if (!sessao)
            throw new common_1.NotFoundException('Sessão não encontrada');
        return this.prisma.sessao.update({
            where: { id },
            data: updateSessaoDto,
        });
    }
    async remove(id) {
        const sessao = await this.prisma.sessao.findUnique({ where: { id } });
        if (!sessao)
            throw new common_1.NotFoundException('Sessão não encontrada');
        return this.prisma.sessao.delete({ where: { id } });
    }
};
exports.SessaoService = SessaoService;
exports.SessaoService = SessaoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SessaoService);
//# sourceMappingURL=sessao.service.js.map