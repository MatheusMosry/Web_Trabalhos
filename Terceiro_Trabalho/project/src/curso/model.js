import { DataTypes } from 'sequelize';
import sequelize from '../db.js';

const Curso = sequelize.define('Curso', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT }
}, {
  tableName: 'cursos',
  timestamps: true
});

export default Curso;
