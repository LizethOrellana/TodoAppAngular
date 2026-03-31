import { Injectable, Inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ITaskRepository, TASK_REPOSITORY } from '../services/task.repository';
import { Task } from '../models/tasks';

@Injectable({
    providedIn: 'root'
})
export class AddTaskUseCase {
    constructor(@Inject(TASK_REPOSITORY) private repository: ITaskRepository) { }

    execute(task: Partial<Task>): Observable<Task> {
        return this.repository.addTask(task);
    }
}