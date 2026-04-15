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
exports.CreateSessaoDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateSessaoDto {
    filmeId;
    salaId;
    dataHorario;
    valorIngresso;
}
exports.CreateSessaoDto = CreateSessaoDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID do Filme que será exibido', example: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateSessaoDto.prototype, "filmeId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ID da Sala on ocorrerá a sessão', example: 1 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateSessaoDto.prototype, "salaId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Data e Hora de início da sessão (formato ISO 8601)', example: '2023-11-20T19:00:00Z' }),
    (0, class_validator_1.IsDateString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateSessaoDto.prototype, "dataHorario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Valor padrão do ingresso (inteira)', example: 30.00 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateSessaoDto.prototype, "valorIngresso", void 0);
//# sourceMappingURL=create-sessao.dto.js.map