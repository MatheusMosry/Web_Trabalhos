import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Aluno } from './alunos/entities/aluno.entity';
import { Curso } from './cursos/entities/curso.entity';
import { AlunoCurso } from './alunos/entities/aluno-curso.entity';

import { AlunoController } from './alunos/alunos.controller';
import { AlunoService } from './alunos/alunos.service';
import { AlunoRepository } from './alunos/alunos.repository';

import { CursoController } from './cursos/cursos.controller';
import { CursoService } from './cursos/cursos.service';
import { CursoRepository } from './cursos/cursos.repository';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'postgres',
      autoLoadModels: true,
      synchronize: true,
      models: [Aluno, Curso, AlunoCurso],
    }),
    SequelizeModule.forFeature([Aluno, Curso, AlunoCurso]),
  ],
  controllers: [AlunoController, CursoController],
  providers: [AlunoService, AlunoRepository, CursoService, CursoRepository],
})
export class AppModule {}
