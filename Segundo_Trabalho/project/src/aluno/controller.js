import * as alunoService from "./service.js";

export function criarAluno(req, res) {
  try {
    const aluno = alunoService.criarAluno(req.body);
    res.status(201).json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function listarAlunos(req, res) {
  try {
    const alunos = alunoService.listarAlunos();
    res.status(200).json(alunos);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function buscarAluno(req, res) {
  try {
    const aluno = alunoService.buscarAluno(parseInt(req.params.id) - 1);
    if (!aluno) {
      return res.status(404).json({ error: "Aluno não encontrado" });
    }
    res.status(200).json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function atualizarAluno(req, res) {
  try {
    alunoService.atualizarAluno(parseInt(req.params.id) - 1, req.body);
    if (!aluno) {
      return res.status(404).json({ error: "Aluno não encontrado" });
    }
    res.status(200).json(aluno);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export function deletarAluno(req, res) {
  try {
    alunoService.deletarAluno(parseInt(req.params.id) - 1);
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}
