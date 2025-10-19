const alunos = [{ nome: "João" }, { nome: "Maria" }];
const cursos = [{ nome: "Prog. Web", id: 1 }];

export function getAlunos() {
  return alunos;
}

export function setAlunos(aluno) {
  return alunos.push(aluno);
}

export function getCursos() {
  return cursos;
}

export function setCursos(curso) {
  return cursos.push(curso);
}
