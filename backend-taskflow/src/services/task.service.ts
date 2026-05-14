import { Task } from '../models/task.model';

export class TaskService {
  static getByStatus(status: string) {
    return Task.findAll({ where: { status } });
  }

  static create(data: any) {
    return Task.create(data);
  }

  static updateStatus(id: number, status: string) {
    return Task.update({ status }, { where: { id } });
  }
}
