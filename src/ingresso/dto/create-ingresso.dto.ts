import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateIngressoDto {
  @ApiProperty({ description: 'ID da sessão que o cliente vai assistir', example: 1 })
  @IsNumber()
  @Min(1)
  sessaoId: number;

  @ApiProperty({ description: 'Tipo do ingresso, geralmente Meia ou Inteira', example: 'Inteira' })
  @IsString()
  @IsNotEmpty()
  tipo: string;

  @ApiProperty({ description: 'O valor final pago pelo cliente nesse ingresso específico', example: 30.00 })
  @IsNumber()
  @Min(0)
  valorPago: number;
}
