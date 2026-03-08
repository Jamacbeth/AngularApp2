import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddTaskComponent } from './add-task/add-task.component';
import { TaskListComponent } from './task-list/task-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddTaskComponent, TaskListComponent],
  template: `
    <header>
      <h1>Daily Task Manager</h1>
    </header>
    <main>
      <app-add-task></app-add-task>
      <app-task-list></app-task-list>
    </main>
  `,
  styles: [`header { text-align: center; padding: 20px; background: #f0f4f8; } main { max-width: 800px; margin: 0 auto; }`]
})
export class AppComponent {}