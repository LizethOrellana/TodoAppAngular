import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ITaskRepository } from '../../core/services/task.repository';
import { Task } from '../../core/models/tasks';
import { IUserRepository } from '../../core/services/user.repository';
import { User } from '../../core/models/user';

@Injectable({
    providedIn: 'root'
})
export class UserHttpRepository implements IUserRepository {
    private apiUrl = 'http://localhost:5205/api/users';

    constructor(private http: HttpClient) { }

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(this.apiUrl);
    }

    addUser(user: Partial<User>): Observable<User> {
        return this.http.post<User>(this.apiUrl, user);
    }
}