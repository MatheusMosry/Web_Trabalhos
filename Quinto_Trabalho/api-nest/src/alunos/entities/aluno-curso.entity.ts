import { Table, Column, Model, ForeignKey } from 'sequelize-typescript';
import { Aluno } from './aluno.entity';
import { Curso } from '../../cursos/entities/curso.entity';

@Table({ tableName: 'aluno_cursos' })
export class AlunoCurso extends Model<AlunoCurso> {
  @ForeignKey(() => Aluno)
  @Column
  alunoId: number;

  @ForeignKey(() => Curso)
  @Column
  cursoId: number;
}
