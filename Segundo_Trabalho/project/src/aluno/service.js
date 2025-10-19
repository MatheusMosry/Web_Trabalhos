import { findAll } from "../curso/repository";
import * as alunosRepo from "./repository";

export function criarAluno(aluno) {
  let cursos = findAll();
  let curso_existe = cursos.find((curso) => curso.id == aluno.curso_id);

  if (!curso_existe) {
    return res.status(400).json({ error: "Curso não encontrado" });
  }

  alunosRepo.create(aluno);
  return aluno;
}

export function listarAlunos() {
  return alunosRepo.findAll();
}

export function buscarAluno(id) {
  return alunosRepo.findOne(id);
}

export function atualizarAluno(id, alunoNovo) {
  let cursos = findAll();
  let curso_existe = cursos.find((curso) => curso.id == alunoNovo.curso_id);

  if (!curso_existe) {
    return res.status(400).json({ error: "Curso não encontrado" });
  }

  alunosRepo.update(id, alunoNovo);
}

export function deletarAluno(id) {
  alunosRepo.destroy(id);
}
