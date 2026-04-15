import { Controller, Get, Post, Body, Param, ParseIntPipe, Patch, Delete } from '@nestjs/common';
import { FilmeService } from './filme.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Filmes')
@Controller('filme')
export class FilmeController {
  constructor(private readonly filmeService: FilmeService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastra um novo filme' })
  create(@Body() createFilmeDto: CreateFilmeDto) {
    return this.filmeService.create(createFilmeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Filmes em exibição com seus Gêneros' })
  findAll() {
    return this.filmeService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca as informações detalhadas de um filme' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.filmeService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza um filme existente' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateFilmeDto: any) {
    return this.filmeService.update(id, updateFilmeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove um filme pelo ID' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.filmeService.remove(id);
  }
}
