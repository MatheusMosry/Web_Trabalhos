import * as alunoRepository from './repository.js';

export async function listarAlunos() {
  return alunoRepository.getAlunos();
}

export async function buscarAluno(id) {
  const aluno = await alunoRepository.getAlunoById(id);
  if (!aluno) throw new Error('Aluno não encontrado');
  return aluno;
}

export async function criarAluno(data) {
  return alunoRepository.createAluno(data);
}

export async function atualizarAluno(id, data) {
  return alunoRepository.updateAluno(id, data);
}

export async function removerAluno(id) {
  return alunoRepository.deleteAluno(id);
}
