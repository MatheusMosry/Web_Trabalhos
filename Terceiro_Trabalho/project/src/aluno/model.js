import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Aluno = sequelize.define('Aluno', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true }
}, {
  tableName: 'alunos',
  timestamps: true // cria createdAt e updatedAt
});

export default Aluno;
