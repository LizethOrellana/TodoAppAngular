import { Observable } from 'rxjs';
import { User } from '../models/user';

export interface IUserRepository {
    getUsers(): Observable<User[]>;
    addUser(user: Partial<User>): Observable<User>;
}