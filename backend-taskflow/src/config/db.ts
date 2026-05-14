import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('taskflow', 'root', '', {
  host: 'localhost',
  dialect: 'mysql'
});

sequelize
  .authenticate()
  .then(() => console.log('DB connected'))
  .catch(err => console.error('DB error:', err));

export default sequelize;
