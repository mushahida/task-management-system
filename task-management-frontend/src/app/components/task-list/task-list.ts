import { Component , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../services/task';
import { TaskForm } from '../task-form/task-form';
import { Task as TaskModel } from '../../models/task.model';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskForm],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList implements OnInit {
  tasks: TaskModel[] = [];
  filter: 'all' | 'completed' | 'active' = 'all';
  showForm = false;
  editTask: TaskModel | null = null;

  constructor(private taskService: Task){}
  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void{
    const completed = this.filter === 'all' ? undefined : this.filter === 'completed';

    this.taskService.getTasks(completed).subscribe({
      next: (tasks)=>{
        this.tasks = tasks;
      },
      error: (error)=>{
        console.error('Failed to load tasks:', error);
      }
    });
  }

  get filteredTasks(): TaskModel[]{
    switch(this.filter){
      case 'active':
        return this.tasks.filter(t => !t.completed);
      case 'completed':
        return this.tasks.filter(t => t.completed);
      default:
        return this.tasks;
    }
  }

  setFilter(filter: 'all' | 'active' | 'completed'): void{
    this.filter = filter;
    this.loadTasks();
  }

  toggleTask(task: TaskModel): void{
    this.taskService.updateTask(task.id, { completed: !task.completed})
    .subscribe({
      next:()=>{
        this.loadTasks();
      }
    });
  }

  deleteTask(id: number): void{
    if(confirm('Are you sure you want to delete this task?')){
      this.taskService.deleteTask(id).subscribe({
        next:()=>{
          this.loadTasks();
        } 
      });
    }
  }

  openForm(task?: TaskModel): void{
    this.editTask = task || null;
    this.showForm = true;
  }

  closeForm() : void{
    this.showForm = false;
    this.editTask = null;
  }

  onTaskSaved(): void{
    this.closeForm();
    this.loadTasks();
  }

}
