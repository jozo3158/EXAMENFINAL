import { Request, Response } from 'express';
import { TaskService } from '../services/task.service';

export class TaskController {
  static async getByStatus(req: Request, res: Response) {
    const tasks = await TaskService.getByStatus(req.params.status);
    res.json(tasks);
  }

  static async create(req: Request, res: Response) {
    const task = await TaskService.create(req.body);
    res.json(task);
  }

  static async updateStatus(req: Request, res: Response) {
    const { id } = req.params;
    const { status } = req.body;
    await TaskService.updateStatus(Number(id), status);
    res.json({ message: 'Status updated' });
  }
}
