"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const prisma_module_1 = require("./prisma/prisma.module");
const filme_module_1 = require("./filme/filme.module");
const sala_module_1 = require("./sala/sala.module");
const sessao_module_1 = require("./sessao/sessao.module");
const ingresso_module_1 = require("./ingresso/ingresso.module");
const pedido_module_1 = require("./pedido/pedido.module");
const snack_module_1 = require("./snack/snack.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', 'public'),
                exclude: ['/api/(.*)', '/filme(.*)', '/sala(.*)', '/sessao(.*)', '/snack(.*)', '/ingresso(.*)', '/pedido(.*)'],
            }),
            prisma_module_1.PrismaModule,
            filme_module_1.FilmeModule,
            sala_module_1.SalaModule,
            sessao_module_1.SessaoModule,
            ingresso_module_1.IngressoModule,
            pedido_module_1.PedidoModule,
            snack_module_1.SnackModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map