import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from '../task.service';
import { DueDatePipe } from '../due-date.pipe';
import { PriorityHighlightDirective } from '../priority-highlight.directive';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, DueDatePipe, PriorityHighlightDirective],
  template: `
    <h2>Your Tasks</h2>
    <ul *ngIf="tasks$ | async as tasks; else noTasks">
      <li *ngFor="let task of tasks"
          [appPriorityHighlight]="task.priority"
          [style.text-decoration]="task.completed ? 'line-through' : 'none'">
        <strong>{{ task.title }}</strong>
        <p>{{ task.description }}</p>
        <p>Due: {{ task.dueDate | dueDate }}</p>
        <p>Priority: {{ task.priority | titlecase }}</p>
        <button (click)="markCompleted(task.id)" [disabled]="task.completed">
          {{ task.completed ? 'Done!' : 'Mark Complete' }}
        </button>
      </li>
    </ul>
    <ng-template #noTasks>
      <p>No tasks yet. Add one above!</p>
    </ng-template>
  `,
  styles: [`ul { list-style: none; padding: 0; } li { margin: 16px 0; border: 1px solid #ddd; padding: 12px; border-radius: 6px; }`]
})
export class TaskListComponent {
  tasks$: Observable<Task[]>;

  constructor(private taskService: TaskService) {
    this.tasks$ = this.taskService.getTasks();
  }

  markCompleted(id: number) {
    this.taskService.markAsCompleted(id);
  }
}