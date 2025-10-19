import db from '../db.js';

export async function getAlunos() {
  return db('alunos').select('*');
}

export async function getAlunoById(id) {
  return db('alunos').where({ id }).first();
}

export async function createAluno(aluno) {
  return db('alunos').insert(aluno);
}

export async function updateAluno(id, aluno) {
  return db('alunos').where({ id }).update(aluno);
}

export async function deleteAluno(id) {
  return db('alunos').where({ id }).del();
}
