import { Controller, Get, Post, Body, Param, HttpStatus, HttpCode, Patch, Delete } from '@nestjs/common';
import { SnackService } from './snack.service';
import { CreateSnackDto } from './dto/create-snack.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('snack')
@Controller('snack')
export class SnackController {
  constructor(private readonly snackService: SnackService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Cadastrar um novo snack' })
  @ApiResponse({ status: 201, description: 'Snack criado com sucesso.' })
  create(@Body() createSnackDto: CreateSnackDto) {
    return this.snackService.create(createSnackDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os snacks' })
  findAll() {
    return this.snackService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Buscar snack por ID' })
  findOne(@Param('id') id: string) {
    return this.snackService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza detalhes do snack' })
  update(@Param('id') id: string, @Body() updateSnackDto: any) {
    return this.snackService.update(+id, updateSnackDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove um snack pelo ID' })
  remove(@Param('id') id: string) {
    return this.snackService.remove(+id);
  }
}

