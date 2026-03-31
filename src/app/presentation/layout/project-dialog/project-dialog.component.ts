import { Component, OnInit } from '@angular/core';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Project } from '../../../core/models/project';
import { ProjectHttpRepository } from '../../../infrastructure/repositories/project.http.repository';
@Component({
  selector: 'app-project-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule],
  templateUrl: './project-dialog.component.html',
  styleUrls: ['./project-dialog.component.css']
})
export class ProjectDialogComponent implements OnInit {
  projects: Project[] = [];
  newProjectName = '';

  constructor(
    private repo: ProjectHttpRepository,
    private dialogRef: MatDialogRef<ProjectDialogComponent>
  ) { }

  ngOnInit(): void {
    this.repo.getProjects().subscribe({
      next: (data) => this.projects = data,
      error: (err) => console.error('Error cargando proyectos', err)
    });
  }

  selectProject(project: Project): void {
    this.dialogRef.close(project);
  }

  addProject(): void {
    if (!this.newProjectName.trim()) return;
    this.repo.addProject({ name: this.newProjectName }).subscribe({
      next: (project) => {
        this.projects.push(project);
        this.newProjectName = '';
      },
      error: (err) => console.error('Error creando proyecto', err)
    });
  }
}