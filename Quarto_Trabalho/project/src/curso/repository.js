import db from '../db.js';

export async function getCursos() {
  return db('cursos').select('*');
}

export async function getCursoById(id) {
  return db('cursos').where({ id }).first();
}

export async function createCurso(curso) {
  return db('cursos').insert(curso);
}

export async function updateCurso(id, curso) {
  return db('cursos').where({ id }).update(curso);
}

export async function deleteCurso(id) {
  return db('cursos').where({ id }).del();
}
