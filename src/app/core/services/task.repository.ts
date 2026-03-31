import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../models/tasks';

export interface ITaskRepository {
    // GET: api/tasks/by-project/{projectId}
    getTasksByProject(projectId: number): Observable<Task[]>;

    // GET: api/tasks
    getAllTasks(): Observable<Task[]>;

    // GET: api/tasks/status
    getTaskStatus(): Observable<{ done: number; pending: number; inProcess: number; deleted: number }>;

    // GET: api/tasks/deleted
    getDeletedTasks(): Observable<Task[]>;

    // GET: api/tasks/search?query=texto
    searchTasks(query: string): Observable<Task[]>;

    // POST: api/tasks
    addTask(task: Partial<Task>): Observable<Task>;

    // PUT: api/tasks/{id}
    updateTask(id: number, task: Task): Observable<Task>;

    // PUT: api/tasks/{id}/complete
    completeTask(id: number): Observable<Task>;

    // PUT: api/tasks/{id}/start
    startTask(id: number): Observable<Task>;

    // PUT: api/tasks/{id}/assign/{userId}
    assignTask(id: number, userId: number): Observable<Task>;

    // DELETE: api/tasks/{id}
    deleteTask(id: number): Observable<Task>;
}

// 👇 Token de inyección
export const TASK_REPOSITORY = new InjectionToken<ITaskRepository>('TASK_REPOSITORY');