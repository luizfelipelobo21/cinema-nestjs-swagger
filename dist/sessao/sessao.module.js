"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessaoModule = void 0;
const common_1 = require("@nestjs/common");
const sessao_controller_1 = require("./sessao.controller");
const sessao_service_1 = require("./sessao.service");
let SessaoModule = class SessaoModule {
};
exports.SessaoModule = SessaoModule;
exports.SessaoModule = SessaoModule = __decorate([
    (0, common_1.Module)({
        controllers: [sessao_controller_1.SessaoController],
        providers: [sessao_service_1.SessaoService]
    })
], SessaoModule);
//# sourceMappingURL=sessao.module.js.map