import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/db';

export class Project extends Model {}

Project.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: false }
  },
  {
    sequelize,
    tableName: 'projects'
  }
);
