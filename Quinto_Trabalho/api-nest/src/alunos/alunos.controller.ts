import { Controller, Get, Post, Put, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { AlunoService } from './alunos.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';

@Controller('alunos')
export class AlunoController {
  constructor(private readonly alunoService: AlunoService) {}

  @Get()
  listar(@Query('comCursos') comCursos: string) {
    return this.alunoService.listar(comCursos === 'true');
  }

  @Get(':id')
  buscar(@Param('id') id: number, @Query('comCursos') comCursos: string) {
    return this.alunoService.buscar(id, comCursos === 'true');
  }

  @Post()
  criar(@Body() dto: CreateAlunoDto) {
    return this.alunoService.criar(dto);
  }

  @Put(':id')
  @Patch(':id')
  atualizar(@Param('id') id: number, @Body() dto: UpdateAlunoDto) {
    return this.alunoService.atualizar(id, dto);
  }

  @Delete(':id')
  deletar(@Param('id') id: number) {
    return this.alunoService.deletar(id);
  }
}
