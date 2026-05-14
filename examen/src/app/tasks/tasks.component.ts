import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatListModule } from '@angular/material/list';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { CreateTaskComponent } from './create-task/create-task.component';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatListModule,
    MatButtonToggleModule,
    CreateTaskComponent
  ],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent {
  tasks: any[] = [];
  selectedStatus = 'pending';

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasksByStatus(this.selectedStatus).subscribe(res => {
      this.tasks = res;
    });
  }

  changeStatus(task: any, status: string) {
    this.taskService.updateStatus(task.id, status).subscribe(() => {
      this.loadTasks();
    });
  }
}
