import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Curso } from './entities/curso.entity';
import { Aluno } from '../alunos/entities/aluno.entity';

@Injectable()
export class CursoRepository {
  constructor(
    @InjectModel(Curso) private readonly cursoModel: typeof Curso
  ) {}

  findAll(includeAlunos = false) {
    return this.cursoModel.findAll({ include: includeAlunos ? [Aluno] : [] });
  }

  findById(id: number, includeAlunos = false) {
    return this.cursoModel.findByPk(id, { include: includeAlunos ? [Aluno] : [] });
  }

  create(data: any) {
    return this.cursoModel.create(data);
  }

  update(id: number, data: any) {
    return this.cursoModel.update(data, { where: { id } });
  }

  remove(id: number) {
    return this.cursoModel.destroy({ where: { id } });
  }
}
