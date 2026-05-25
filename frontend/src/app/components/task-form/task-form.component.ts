import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css',
})
export class TaskFormComponent {
  @Output() taskCreated = new EventEmitter<TaskItem>();

  title = '';
  description = '';
  submitting = false;
  error = '';

  constructor(private taskService: TaskService) {}

  submit(): void {
    if (!this.title.trim()) return;

    this.submitting = true;
    this.error = '';

    this.taskService
      .create({
        title: this.title.trim(),
        description: this.description.trim() || undefined,
      })
      .subscribe({
        next: (task) => {
          this.taskCreated.emit(task);
          this.title = '';
          this.description = '';
          this.submitting = false;
        },
        error: () => {
          this.error = 'Failed to create task. Make sure the backend is running.';
          this.submitting = false;
        },
      });
  }
}
