import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import {
  DragDropModule,
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem
} from '@angular/cdk/drag-drop';

import { Task } from '../../../core/models/tasks';
import { TaskHttpRepository } from '../../../infrastructure/repositories/task.http.repository';
import { FormsModule } from '@angular/forms';
import { Project } from '../../../core/models/project';
import { ProjectHttpRepository } from '../../../infrastructure/repositories/project.http.repository';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, NgFor, DragDropModule, FormsModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  Projects: Project[] = [];
  //  DATA
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  paginatedTasks: Task[] = [];

  //  SEARCH
  searchText: string = '';


  currentPage: number = 1;
  pageSize: number = 5;
  totalPages: number = 1;

  // KANBAN
  pending: Task[] = [];
  inprocess: Task[] = [];
  done: Task[] = [];

  selectedProjectId: number | null = null;

  showDeleted: boolean = false;

  constructor(private taskRepo: TaskHttpRepository, private projectRepo: ProjectHttpRepository) { }

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectRepo.getProjects().subscribe({
      next: (projects: Project[]) => {
        this.Projects = projects;
      },
      error: (err) => console.error('Error cargando proyectos', err)
    });
  }

  onProjectChange() {
    if (!this.selectedProjectId) return;

    if (this.showDeleted) {
      this.taskRepo.getDeletedTasks().subscribe(tasks => {
        this.tasks = tasks.filter(t => t.projectId == this.selectedProjectId);
        this.afterLoad();
      });
    } else {
      this.taskRepo.getTasksByProject(this.selectedProjectId).subscribe(tasks => {
        this.tasks = tasks;
        this.afterLoad();
      });
    }
  }

  afterLoad() {
    this.filterTasks();
  }
  toggleDeleted() {
    this.onProjectChange();
  }

  // LOAD TASKS
  loadTasks(projectId: number): void {
    this.taskRepo.getTasksByProject(projectId).subscribe({
      next: (tasks: Task[]) => {
        this.tasks = tasks;

        this.splitTasks();
        this.filteredTasks = tasks;
        this.updatePagination();
      },
      error: (err) => console.error('Error cargando tareas', err)
    });
  }

  // SPLIT TASKS
  splitTasks(): void {
    this.pending = this.tasks.filter(t => t.status === 'Pending');
    this.inprocess = this.tasks.filter(t => t.status === 'InProcess');
    this.done = this.tasks.filter(t => t.status === 'Done');
  }

  // SEARCH
  filterTasks(): void {
    const text = this.searchText.toLowerCase();

    this.filteredTasks = this.tasks.filter(task =>
      task.title.toLowerCase().includes(text) ||
      task.description?.toLowerCase().includes(text)
    );

    this.currentPage = 1;
    this.updatePagination();
  }

  // PAGINATION
  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredTasks.length / this.pageSize);

    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;

    this.paginatedTasks = this.filteredTasks.slice(start, end);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }

  // UPDATE
  editTask(task: Task): void {
    const newTitle = prompt('Editar título', task.title);
    const newDesc = prompt('Editar descripción', task.description);

    if (newTitle !== null) task.title = newTitle;
    if (newDesc !== null) task.description = newDesc;

    this.taskRepo.updateTask(task.id, task).subscribe({
      next: () => console.log('Tarea actualizada'),
      error: err => console.error('Error editando', err)
    });
  }

  // DELETE
  deleteTask(task: Task): void {
    task.status = 'Deleted';

    this.taskRepo.updateTask(task.id, task).subscribe(() => {
      this.loadTasks(this.selectedProjectId!);
    });
  }

  // RESTORE
  restoreTask(task: Task): void {
    task.status = 'Pending';

    this.taskRepo.updateTask(task.id, task).subscribe(() => {
      this.loadTasks(this.selectedProjectId!);
    });
  }

  //  DRAG & DROP
  drop(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      return;
    }

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    const movedTask = event.container.data[event.currentIndex];

    const statusMap: Record<string, string> = {
      pending: 'Pending',
      inprocess: 'InProcess',
      done: 'Done'
    };

    movedTask.status = statusMap[event.container.id];

    this.taskRepo.updateTask(movedTask.id, movedTask).subscribe({
      next: () => console.log('Estado actualizado'),
      error: err => console.error('Error actualizando estado', err)
    });
  }

  filterDeletedTasks() {
    const text = this.searchText.toLowerCase();

    this.filteredTasks = this.tasks.filter(task => {

      const matchesText =
        task.title.toLowerCase().includes(text) ||
        task.description?.toLowerCase().includes(text);


      const matchesDeleted = this.showDeleted
        ? task.status === 'Deleted'
        : task.status !== 'Deleted';

      return matchesText && matchesDeleted;
    });

    this.currentPage = 1;
    this.updatePagination();
  }

}