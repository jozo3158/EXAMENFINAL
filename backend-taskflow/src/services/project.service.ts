import { Project } from '../models/project.model';

export class ProjectService {
  static getAll() {
    return Project.findAll();
  }

  static create(data: any) {
    return Project.create(data);
  }
}
