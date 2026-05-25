import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { TaskItem } from '../../models/task.model';
import { TaskFormComponent } from '../task-form/task-form.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskFormComponent],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
})
export class TaskListComponent implements OnInit {
  tasks: TaskItem[] = [];
  loading = false;
  error = '';

  constructor(private taskService: TaskService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.error = '';
    this.taskService.getAll().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Failed to load tasks. Make sure the backend is running.';
        this.loading = false;
        this.cdr.detectChanges();
      },
    });
  }

  onTaskCreated(task: TaskItem): void {
    this.tasks = [task, ...this.tasks];
  }

  toggleComplete(task: TaskItem): void {
    this.taskService
      .update(task.id, {
        title: task.title,
        description: task.description,
        isCompleted: !task.isCompleted,
      })
      .subscribe({
        next: (updated) => {
          this.tasks = this.tasks.map((t) => (t.id === updated.id ? updated : t));
        },
        error: () => {
          this.error = 'Failed to update task.';
        },
      });
  }

  deleteTask(id: number): void {
    if (!confirm('Delete this task?')) return;
    this.taskService.delete(id).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((t) => t.id !== id);
      },
      error: () => {
        this.error = 'Failed to delete task.';
      },
    });
  }
}
