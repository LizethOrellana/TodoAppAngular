import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITaskRepository } from '../../core/services/task.repository';
import { Task } from '../../core/models/tasks';

@Injectable({
  providedIn: 'root'
})
export class TaskHttpRepository implements ITaskRepository {
  private apiUrl = 'http://localhost:5205/api/tasks';

  constructor(private http: HttpClient) { }

  // GET: api/tasks/by-project/{projectId}
  getTasksByProject(projectId: number): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/by-project/${projectId}`);
  }

  // GET: api/tasks
  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.apiUrl);
  }

  // GET: api/tasks/status
  getTaskStatus(): Observable<{ done: number; pending: number; inProcess: number; deleted: number }> {
    return this.http.get<{ done: number; pending: number; inProcess: number; deleted: number }>(`${this.apiUrl}/status`);
  }

  // GET: api/tasks/deleted
  getDeletedTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/deleted`);
  }

  // GET: api/tasks/search?query=texto
  searchTasks(query: string): Observable<Task[]> {
    return this.http.get<Task[]>(`${this.apiUrl}/search?query=${query}`);
  }

  // POST: api/tasks
  addTask(task: Partial<Task>): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  // PUT: api/tasks/{id}
  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task);
  }

  // PUT: api/tasks/{id}/complete
  completeTask(id: number): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}/complete`, {});
  }

  // PUT: api/tasks/{id}/start
  startTask(id: number): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}/start`, {});
  }

  // PUT: api/tasks/{id}/assign/{userId}
  assignTask(id: number, userId: number): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}/assign/${userId}`, {});
  }

  // DELETE: api/tasks/{id}
  deleteTask(id: number): Observable<Task> {
    return this.http.delete<Task>(`${this.apiUrl}/${id}`);
  }
}