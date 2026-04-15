import { Controller, Get, Post, Body, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { SessaoService } from './sessao.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Sessões')
@Controller('sessao')
export class SessaoController {
  constructor(private readonly sessaoService: SessaoService) {}

  @Post()
  @ApiOperation({ summary: 'Abre uma nova sessão para exibição' })
  create(@Body() createSessaoDto: CreateSessaoDto) {
    // O controller apenas recebe o Body garantido pelo ValidationPipe, tudo vai pro service.
    return this.sessaoService.create(createSessaoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lista todas as sessões agendadas' })
  findAll() {
    return this.sessaoService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Dados únicos de uma sessão com IDs atrelados relatados' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sessaoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza uma sessão já agendada' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateSessaoDto: any) {
    return this.sessaoService.update(id, updateSessaoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove uma sessão pelo ID' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.sessaoService.remove(id);
  }
}

