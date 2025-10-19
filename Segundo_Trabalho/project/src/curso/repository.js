import { getCursos, setCursos } from "../db";

export function create(curso) {
  setCursos(curso);
}

export function findAll() {
  return getcursos();
}

export function findOne(id) {
  return getcursos()[id - 1];
}

export function update(id, cursoNovo) {
  let cursos = getcursos();
  cursos[id - 1] = cursoNovo;
}

export function destroy(id) {
  let cursos = getcursos();
  cursos.splice(id - 1, 1);
}
