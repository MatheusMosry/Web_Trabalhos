import * as cursoService from './service.js';

export function criarCurso(req, res) {
  try {
    const curso = cursoService.criarCurso(req.body);
    res.status(201).json(curso);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function listarCursos(req, res) {
  try {
    const cursos = cursoService.listarCursos();
    res.status(200).json(cursos);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
} 

export function buscarCurso(req, res) {
  try {
    const curso = cursoService.buscarCurso(parseInt(req.params.id) - 1);
    if (!curso) {
      return res.status(404).json({ error: "Curso não encontrado" });
    }
    res.status(200).json(curso);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function atualizarCurso(req, res) {
  try {
    cursoService.atualizarCurso(parseInt(req.params.id) - 1, req.body);
    if (!curso) {
      return res.status(404).json({ error: "Curso não encontrado" });
    }
    res.status(200).json(curso);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function deletarCurso(req, res) {
  try {
    cursoService.deletarCurso(parseInt(req.params.id) - 1);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}