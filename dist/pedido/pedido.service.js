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
exports.PedidoService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PedidoService = class PedidoService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPedidoDto) {
        const ingressos = await this.prisma.ingresso.findMany({
            where: { id: { in: createPedidoDto.ingressosIds } }
        });
        const snacks = await this.prisma.snack.findMany({
            where: { id: { in: createPedidoDto.snacksIds } }
        });
        if (ingressos.length !== createPedidoDto.ingressosIds.length) {
            throw new common_1.NotFoundException('Algum Ingresso listado não foi encontrado no banco.');
        }
        if (snacks.length !== createPedidoDto.snacksIds.length) {
            throw new common_1.NotFoundException('Algum Snack listado não foi encontrado no banco.');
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
    async findOne(id) {
        const pedido = await this.prisma.pedido.findUnique({
            where: { id },
            include: { ingressos: true, snacks: true }
        });
        if (!pedido)
            throw new common_1.NotFoundException('Pedido não processado/encontrado');
        return pedido;
    }
};
exports.PedidoService = PedidoService;
exports.PedidoService = PedidoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PedidoService);
//# sourceMappingURL=pedido.service.js.map