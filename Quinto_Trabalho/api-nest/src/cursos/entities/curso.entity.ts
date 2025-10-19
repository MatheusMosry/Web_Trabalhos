import { Table, Column, Model, DataType, BelongsToMany } from 'sequelize-typescript';
import { Aluno } from '../../alunos/entities/aluno.entity';
import { AlunoCurso } from '../../alunos/entities/aluno-curso.entity';

@Table({ tableName: 'cursos' })
export class Curso extends Model<Curso> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  nome: string;

  @Column({ type: DataType.TEXT })
  descricao: string;

  @BelongsToMany(() => Aluno, () => AlunoCurso)
  alunos: Aluno[];
}
