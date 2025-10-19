import { Controller, Get, Post, Put, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { CursoService } from './cursos.service';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';

@Controller('cursos')
export class CursoController {
  constructor(private readonly cursoService: CursoService) {}

  @Get()
  listar(@Query('comAlunos') comAlunos: string) {
    return this.cursoService.listar(comAlunos === 'true');
  }

  @Get(':id')
  buscar(@Param('id') id: number, @Query('comAlunos') comAlunos: string) {
    return this.cursoService.buscar(id, comAlunos === 'true');
  }

  @Post()
  criar(@Body() dto: CreateCursoDto) {
    return this.cursoService.criar(dto);
  }

  @Put(':id')
  @Patch(':id')
  atualizar(@Param('id') id: number, @Body() dto: UpdateCursoDto) {
    return this.cursoService.atualizar(id, dto);
  }

  @Delete(':id')
  deletar(@Param('id') id: number) {
    return this.cursoService.deletar(id);
  }
}
