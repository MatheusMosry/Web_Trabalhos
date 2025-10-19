import { Table, Column, Model, DataType, BelongsToMany } from 'sequelize-typescript';
import { Curso } from '../../cursos/entities/curso.entity';
import { AlunoCurso } from '../../alunos/entities/aluno-curso.entity';

@Table({ tableName: 'alunos' })
export class Aluno extends Model<Aluno> {
  @Column({ type: DataType.INTEGER, autoIncrement: true, primaryKey: true })
  id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  nome: string;

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  email: string;

  @BelongsToMany(() => Curso, () => AlunoCurso)
  cursos: Curso[];
}
