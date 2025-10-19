import * as cursoRepository from './repository.js';

export async function listarCursos() {
  return cursoRepository.getCursos();
}

export async function buscarCurso(id) {
  const curso = await cursoRepository.getCursoById(id);
  if (!curso) throw new Error('Curso não encontrado');
  return curso;
}

export async function criarCurso(data) {
  return cursoRepository.createCurso(data);
}

export async function atualizarCurso(id, data) {
  return cursoRepository.updateCurso(id, data);
}

export async function removerCurso(id) {
  return cursoRepository.deleteCurso(id);
}
