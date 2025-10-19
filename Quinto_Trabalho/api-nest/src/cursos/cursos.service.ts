import { Injectable } from '@nestjs/common';
import { CursoRepository } from './cursos.repository';
import { CreateCursoDto } from './dto/create-curso.dto';
import { UpdateCursoDto } from './dto/update-curso.dto';

@Injectable()
export class CursoService {
  constructor(private readonly cursoRepo: CursoRepository) {}

  listar(comAlunos = false) {
    return this.cursoRepo.findAll(comAlunos);
  }

  buscar(id: number, comAlunos = false) {
    return this.cursoRepo.findById(id, comAlunos);
  }

  criar(dto: CreateCursoDto) {
    return this.cursoRepo.create(dto);
  }

  atualizar(id: number, dto: UpdateCursoDto) {
    return this.cursoRepo.update(id, dto);
  }

  deletar(id: number) {
    return this.cursoRepo.remove(id);
  }
}
