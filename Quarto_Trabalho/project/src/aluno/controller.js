import * as alunoService from './service.js';

export async function getAll(req, res) {
  try {
    const alunos = await alunoService.listarAlunos();
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getById(req, res) {
  try {
    const aluno = await alunoService.buscarAluno(req.params.id);
    res.json(aluno);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
}

export async function create(req, res) {
  try {
    await alunoService.criarAluno(req.body);
    res.status(201).json({ message: 'Aluno criado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function update(req, res) {
  try {
    await alunoService.atualizarAluno(req.params.id, req.body);
    res.json({ message: 'Aluno atualizado com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function remove(req, res) {
  try {
    await alunoService.removerAluno(req.params.id);
    res.json({ message: 'Aluno removido com sucesso' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
