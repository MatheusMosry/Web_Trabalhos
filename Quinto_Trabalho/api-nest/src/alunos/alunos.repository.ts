import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Aluno } from './entities/aluno.entity';
import { Curso } from '../cursos/entities/curso.entity';

@Injectable()
export class AlunoRepository {
  constructor(
    @InjectModel(Aluno) private readonly alunoModel: typeof Aluno
  ) {}

  findAll(includeCursos = false) {
    return this.alunoModel.findAll({ include: includeCursos ? [Curso] : [] });
  }

  findById(id: number, includeCursos = false) {
    return this.alunoModel.findByPk(id, { include: includeCursos ? [Curso] : [] });
  }

  create(data: any) {
    return this.alunoModel.create(data);
  }

  update(id: number, data: any) {
    return this.alunoModel.update(data, { where: { id } });
  }

  remove(id: number) {
    return this.alunoModel.destroy({ where: { id } });
  }
}
