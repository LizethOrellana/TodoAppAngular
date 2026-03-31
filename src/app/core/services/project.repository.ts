import { Observable } from 'rxjs';
import { Project } from '../models/project';

export interface IProjectRepository {
    getProjects(): Observable<Project[]>;
    addProject(project: Partial<Project>): Observable<Project>;
}