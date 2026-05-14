import express from 'express';
import cors from 'cors';
import projectRoutes from './routes/project.routes';
import taskRoutes from './routes/task.routes';
import './config/db';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/projects', projectRoutes);
app.use('/tasks', taskRoutes);

app.listen(3000, () => {
  console.log('Backend running on http://localhost:3000');
});
