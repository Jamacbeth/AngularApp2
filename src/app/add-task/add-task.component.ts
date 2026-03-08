import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <form [formGroup]="taskForm" (ngSubmit)="onSubmit()">
      <div>
        <label>Title:</label>
        <input formControlName="title" required>
      </div>
      <div>
        <label>Description:</label>
        <textarea formControlName="description"></textarea>
      </div>
      <div>
        <label>Due Date:</label>
        <input type="date" formControlName="dueDate" required>
      </div>
      <div>
        <label>Priority:</label>
        <select formControlName="priority">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <button type="submit" [disabled]="taskForm.invalid">Add Task</button>
    </form>
  `,
  styles: [`form { display: grid; gap: 12px; max-width: 400px; margin: 20px auto; }`]
})
export class AddTaskComponent {
  taskForm: FormGroup;

  constructor(private fb: FormBuilder, private taskService: TaskService) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      dueDate: ['', Validators.required],
      priority: ['low', Validators.required]
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      const value = this.taskForm.value;
      this.taskService.addTask({
        title: value.title,
        description: value.description,
        dueDate: new Date(value.dueDate),
        priority: value.priority
      });
      this.taskForm.reset({ priority: 'low' });
    }
  }
}