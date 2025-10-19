import { Injectable } from '@nestjs/common';
import { AlunoRepository } from './alunos.repository';
import { CreateAlunoDto } from './dto/create-aluno.dto';
import { UpdateAlunoDto } from './dto/update-aluno.dto';

@Injectable()
export class AlunoService {
  constructor(private readonly alunoRepo: AlunoRepository) {}

  listar(comCursos = false) {
    return this.alunoRepo.findAll(comCursos);
  }

  buscar(id: number, comCursos = false) {
    return this.alunoRepo.findById(id, comCursos);
  }

  criar(dto: CreateAlunoDto) {
    return this.alunoRepo.create(dto);
  }

  atualizar(id: number, dto: UpdateAlunoDto) {
    return this.alunoRepo.update(id, dto);
  }

  deletar(id: number) {
    return this.alunoRepo.remove(id);
  }
}
