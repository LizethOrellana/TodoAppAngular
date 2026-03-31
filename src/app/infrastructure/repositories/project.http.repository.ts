import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Project } from '../../core/models/project';
import { IProjectRepository } from '../../core/services/project.repository';

@Injectable({
    providedIn: 'root'
})
export class ProjectHttpRepository implements IProjectRepository {
    private apiUrl = 'http://localhost:5205/api/projects';

    constructor(private http: HttpClient) { }

    getProjects(): Observable<Project[]> {
        return this.http.get<Project[]>(this.apiUrl);
    }

    addProject(project: Partial<Project>): Observable<Project> {
        return this.http.post<Project>(this.apiUrl, project);
    }

}