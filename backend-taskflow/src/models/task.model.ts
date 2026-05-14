import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/db';
import { Project } from './project.model';

export class Task extends Model {}

Task.init(
  {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: 'pending' },
    projectId: { type: DataTypes.INTEGER, allowNull: false }
  },
  {
    sequelize,
    tableName: 'tasks'
  }
);

Project.hasMany(Task, { foreignKey: 'projectId' });
Task.belongsTo(Project, { foreignKey: 'projectId' });
