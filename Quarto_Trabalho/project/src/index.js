import express from 'express';
import * as alunoController from './aluno/controller.js';
import * as cursoController from './curso/controller.js';

const app = express();
app.use(express.json());

app.get('/alunos', alunoController.getAll);
app.get('/alunos/:id', alunoController.getById);
app.post('/alunos', alunoController.create);
app.put('/alunos/:id', alunoController.update);
app.delete('/alunos/:id', alunoController.remove);

app.get('/cursos', cursoController.getAll);
app.get('/cursos/:id', cursoController.getById);
app.post('/cursos', cursoController.create);
app.put('/cursos/:id', cursoController.update);
app.delete('/cursos/:id', cursoController.remove);

app.listen(3000, () => {
  console.log('🚀 Servidor rodando na porta 3000');
});
