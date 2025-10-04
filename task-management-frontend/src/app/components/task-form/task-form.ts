import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../services/task';
import { Task as TaskModel, CreateTaskRequest, UpdateTaskRequest } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskForm implements OnInit {
  @Input() task: TaskModel | null = null;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  formData = {
    title: '',
    description: '',
    priority : 'medium',
    dueDate: ''
  };

  errorMessage = '';

  constructor(private taskService: Task){}

  ngOnInit(): void {
    if(this.task){
      this.formData = {
        title: this.task.title,
        description: this.task.description || '',
        priority: this.task.priority,
        dueDate: this.task.dueDate ? this.formatDate(this.task.dueDate) : ''
      };
    }
  }

  onSubmit(): void{
    this.errorMessage = '';

    if(!this.formData.title.trim()){
      this.errorMessage = 'Title is required.';
      return;
    }

    

    const request = this.task
    
     ? this.taskService.updateTask(this.task.id, {
                         title: this.formData.title,
                       description: this.formData.description || undefined,
                       priority: this.formData.priority,
                       dueDate: this.formData.dueDate || undefined
                     } as UpdateTaskRequest)
                   : this.taskService.createTask({
                        title: this.formData.title,
                     description: this.formData.description || undefined,
                          priority: this.formData.priority,
                         dueDate: this.formData.dueDate || undefined
                       } as CreateTaskRequest);

    request.subscribe({
      next: () => {
        this.saved.emit();
      },
      error: (error)=> {
        this.errorMessage = error.error.message || 'Failed to save task. Please try again.';
      }
      
    });
  }

  onClose(): void{
    this.close.emit();
  }

  private formatDate(date: string): string{
    return new Date(date).toISOString().slice(0,10);
  }

}
