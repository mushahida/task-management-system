import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task as TaskModel, CreateTaskRequest, UpdateTaskRequest } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class Task {
  private apiUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) { }

  getTasks(completed?: boolean): Observable<TaskModel[]> {
    let params = new HttpParams();
    if (completed !== undefined) {
      params =  params.set('completed',completed.toString());
    }
    return this.http.get<TaskModel[]>(this.apiUrl, { params });
  }

  getTask(id: number): Observable<TaskModel> {
    return this.http.get<TaskModel>(`${this.apiUrl}/${id}`);
  }

  createTask(data: CreateTaskRequest): Observable<TaskModel> {
    return this.http.post<TaskModel>(this.apiUrl, data);
  }

  updateTask(id: number, data: UpdateTaskRequest): Observable<TaskModel> {
    return this.http.patch<TaskModel>(`${this.apiUrl}/${id}`, data);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  
}
