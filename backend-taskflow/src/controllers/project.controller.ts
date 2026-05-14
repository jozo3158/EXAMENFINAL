import { Request, Response } from 'express';
import { ProjectService } from '../services/project.service';

export class ProjectController {
  static async getAll(req: Request, res: Response) {
    const projects = await ProjectService.getAll();
    res.json(projects);
  }

  static async create(req: Request, res: Response) {
    const project = await ProjectService.create(req.body);
    res.json(project);
  }
}
