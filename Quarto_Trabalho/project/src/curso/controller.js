import * as cursoService from './service.js';

export async function getAll(req, res) {
  try {
    const cursos = await cursoService.listarCursos();
    res.json(cursos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getById(req, res) {
  try {
    const curso = await cursoService.buscarCurso(req.params.id);
    res.json(curso);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

export async function create(req, res) {
  try {
    await cursoService.criarCurso(req.body);
    res.status(201).json({ message: 'Curso criado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function update(req, res) {
  try {
    await cursoService.atualizarCurso(req.params.id, req.body);
    res.json({ message: 'Curso atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function remove(req, res) {
  try {
    await cursoService.removerCurso(req.params.id);
    res.json({ message: 'Curso removido com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
