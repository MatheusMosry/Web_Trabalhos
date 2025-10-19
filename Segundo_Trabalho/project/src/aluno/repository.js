import { getAlunos, setAlunos } from "../db";

export function create(aluno) {
  setAlunos(aluno);
}

export function findAll() {
  return getAlunos();
}

export function findOne(id) {
  return getAlunos()[id - 1];
}

export function update(id, alunoNovo) {
  let alunos = getAlunos();
  alunos[id - 1] = alunoNovo;
}

export function destroy(id) {
  let alunos = getAlunos();
  alunos.splice(id - 1, 1);
}
