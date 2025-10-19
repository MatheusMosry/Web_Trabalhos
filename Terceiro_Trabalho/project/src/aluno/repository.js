import Aluno from './model.js';

export async function findAll() {
  return Aluno.findAll();
}

export async function findById(id) {
  return Aluno.findByPk(id);
}

export async function create(data) {
  return Aluno.create(data);
}

export async function update(id, data) {
  return Aluno.update(data, { where: { id } });
}

export async function remove(id) {
  return Aluno.destroy({ where: { id } });
}
