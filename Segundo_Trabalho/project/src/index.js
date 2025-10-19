import express from "express";
import * as alunoController from "./aluno/controller.js";
import * as cursoController from "./curso/controller.js";
const app = express();
const port = 3000;

app.use(express.json());

app.post("/alunos", alunoController.criarAluno);
app.get("/alunos", alunoController.listarAlunos);
app.get("/alunos/:id", alunoController.buscarAluno);
app.put("/alunos/:id", alunoController.atualizarAluno);
app.delete("/alunos/:id", alunoController.deletarAluno);

app.post("/cursos", cursoController.criarCurso);
app.get("/cursos", cursoController.listarCursos);
app.get("/cursos/:id", cursoController.buscarCurso);
app.put("/cursos/:id", cursoController.atualizarCurso);
app.delete("/cursos/:id", cursoController.deletarCurso);

app.listen(port, () => console.log("Api está sendo executada!"));
