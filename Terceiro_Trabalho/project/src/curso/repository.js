import Curso from './model.js';

export async function findAll() {
  return Curso.findAll();
}

export async function findById(id) {
  return Curso.findByPk(id);
}

export async function create(data) {
  return Curso.create(data);
}

export async function update(id, data) {
  return Curso.update(data, { where: { id } });
}

export async function remove(id) {
  return Curso.destroy({ where: { id } });
}
