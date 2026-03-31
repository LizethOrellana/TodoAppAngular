import { Component, OnInit } from '@angular/core';
import { ProjectHttpRepository } from '../../../infrastructure/repositories/project.http.repository';
import { Project } from '../../../core/models/project';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, NgFor, FormsModule],
  templateUrl: './project-list.component.html',
  styleUrls: ['./project-list.component.css']
})
export class ProjectListComponent implements OnInit {

  projects: Project[] = [];

  constructor(private repoproject: ProjectHttpRepository) { }

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects() {
    this.repoproject.getProjects().subscribe(res => {
      this.projects = res;
    });
  }

  editProject(project: Project) {
    console.log('Editar proyecto', project);
  }

  deleteProject(project: Project) {
    console.log('Eliminar proyecto', project);

    /*this.repoproject.deleteProject(project.id).subscribe(() => {
      this.loadProjects(); 
    });*/
  }

  isFormOpen = false;

  newProject: Project = {
    id: 0,
    name: ''
  };

  openProjectForm() {
    this.isFormOpen = true;
  }

  closeProjectForm() {
    this.isFormOpen = false;

    //CLENAR FORM
    this.newProject = {
      id: 0,
      name: ''
    };
  }

  createProject() {
    if (!this.newProject.name.trim()) {
      alert('El nombre es obligatorio');
      return;
    }

    this.repoproject.addProject(this.newProject).subscribe(() => {
      this.loadProjects();
      this.closeProjectForm();
    });
  }
}