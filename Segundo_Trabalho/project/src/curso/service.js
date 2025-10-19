import * as cursosRepo from "./repository";

export function criarCurso(curso) {
  cursosRepo.create(curso);
  return curso;
}

export function listarCursos() {
  return cursosRepo.findAll();
}

export function buscarCurso(id) {
  return cursosRepo.findOne(id);
}

export function atualizarCurso(id, cursoNovo) {
  cursosRepo.update(id, cursoNovo);
}

export function deletarCurso(id) {
  cursosRepo.destroy(id);
}