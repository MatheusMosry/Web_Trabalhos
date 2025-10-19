import sequelize from './db.js';
import './aluno/model.js';
import './curso/model.js';

async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão com banco estabelecida!');

    await sequelize.sync({ alter: true }); 

    const app = express();
    app.use(express.json());

    // Rotas de Alunos
    app.get('/alunos', alunoController.getAll);
    app.get('/alunos/:id', alunoController.getById);
    app.post('/alunos', alunoController.create);
    app.put('/alunos/:id', alunoController.update);
    app.delete('/alunos/:id', alunoController.remove);

    // Rotas de Cursos
    app.get('/cursos', cursoController.getAll);
    app.get('/cursos/:id', cursoController.getById);
    app.post('/cursos', cursoController.create);
    app.put('/cursos/:id', cursoController.update);
    app.delete('/cursos/:id', cursoController.remove);

    app.listen(3000, () => {
      console.log('Servidor rodando na porta 3000');
    });

  } catch (error) {
    console.error('Erro ao conectar no banco:', error);
  }
}

start();
