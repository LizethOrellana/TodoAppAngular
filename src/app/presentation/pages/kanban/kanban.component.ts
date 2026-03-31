import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ProjectDialogComponent } from '../../layout/project-dialog/project-dialog.component';
import { Project } from '../../../core/models/project';
import { Task } from '../../../core/models/tasks';
import { TaskHttpRepository } from '../../../infrastructure/repositories/task.http.repository';
import { CommonModule, NgFor } from '@angular/common';
import { DragDropModule, CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { UserHttpRepository } from '../../../infrastructure/repositories/user.http.repository';
import { FormsModule } from '@angular/forms';
import { EditTaskDialogComponent } from '../../layout/edit-task-dialog/edit-task-dialog.component';
import Swal from 'sweetalert2';
import { SignalRService } from '../../../core/services/signalr.repository';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [CommonModule, NgFor, DragDropModule, FormsModule],
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.css']
})
export class KanbanComponent implements OnInit {

  selectedProject: Project = {
    id: 0,
    name: 'Sin Seleccion'
  };

  tasks: Task[] = [];
  done: Task[] = [];
  inprocess: Task[] = [];
  pending: Task[] = [];

  users: any[] = [];

  // 🔥 MODALES
  showModal: boolean = false;
  showUserModal: boolean = false;

  // 🧾 NUEVA TAREA
  newTask: Task = {
    id: 0,
    title: '',
    description: '',
    status: 'Pending',
    createdAt: new Date(),
    projectId: 0,
    userId: undefined
  };

  // 👤 NUEVO USUARIO
  newUser: any = {
    name: ''
  };

  constructor(
    private dialog: MatDialog,
    private taskRepo: TaskHttpRepository,
    private userRepo: UserHttpRepository,
    private signalR: SignalRService
  ) { }

  ngOnInit(): void {
    this.openProjectDialog();
    this.loadUsers();


    this.signalR.startConnection();

    //Creat
    this.signalR.onTaskCreated(task => {
      this.tasks.push(task);
      this.mapTasksToColumns();
    });

    // UPDATE
    this.signalR.onTaskUpdated(task => {
      const index = this.tasks.findIndex(t => t.id === task.id);
      if (index !== -1) {
        this.tasks[index] = task;
        this.mapTasksToColumns();
      }
    });

    // DELETE
    this.signalR.onTaskDeleted(id => {
      this.tasks = this.tasks.filter(t => t.id !== id);
      this.mapTasksToColumns();
    });
  }

  getUserName(userId: number | undefined): string {
    if (!userId) return 'Sin asignar';

    const user = this.users.find(u => u.id === userId);
    return user ? user.name : 'Sin asignar';
  }
  // ========================
  // Project
  // ========================
  openProjectDialog(): void {
    const dialogRef = this.dialog.open(ProjectDialogComponent, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((project: Project) => {
      if (project) {
        this.selectedProject = project;
        this.loadTasks();
      }
    });
  }

  loadTasks() {
    this.taskRepo.getTasksByProject(this.selectedProject.id).subscribe((tasks: Task[]) => {
      this.tasks = tasks;
      this.mapTasksToColumns();
    });
  }

  mapTasksToColumns() {
    this.done = [];
    this.inprocess = [];
    this.pending = [];

    for (const task of this.tasks) {
      switch (task.status) {
        case 'Done':
          this.done.push(task);
          break;
        case 'InProcess':
          this.inprocess.push(task);
          break;
        default:
          this.pending.push(task);
      }
    }
  }

  // ========================
  // DRAG & DROP
  // ========================
  drop(event: CdkDragDrop<Task[]>) {

    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
      return;
    }

    transferArrayItem(
      event.previousContainer.data,
      event.container.data,
      event.previousIndex,
      event.currentIndex
    );

    const movedTask = event.container.data[event.currentIndex];

    const statusMap: any = {
      pending: 'Pending',
      inprocess: 'InProcess',
      done: 'Done'
    };

    movedTask.status = statusMap[event.container.id];

    this.taskRepo.updateTask(movedTask.id, movedTask).subscribe({
      error: () => {
        // rollback
        transferArrayItem(
          event.container.data,
          event.previousContainer.data,
          event.currentIndex,
          event.previousIndex
        );
      }
    });
  }

  // ========================
  // UPDATE
  // ========================
  editTask(task: Task) {

    const dialogRef = this.dialog.open(EditTaskDialogComponent, {
      width: '450px',
      data: { task }
    });

    dialogRef.afterClosed().subscribe((result: Task) => {
      if (!result) return;

      this.taskRepo.updateTask(task.id, result).subscribe(() => {
        this.loadTasks();
      });
    });
  }

  // ========================
  // Delete & Restore
  // ========================
  deleteTask(task: Task) {

    Swal.fire({
      title: '¿Eliminar tarea?',
      text: task.title,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar'
    }).then((result) => {

      if (result.isConfirmed) {
        this.taskRepo.deleteTask(task.id).subscribe(() => {

          this.tasks = this.tasks.filter(t => t.id !== task.id);
          this.mapTasksToColumns();

          // 🔥 feedback bonito
          Swal.fire({
            icon: 'success',
            title: 'Eliminado',
            text: 'La tarea fue eliminada',
            timer: 1500,
            showConfirmButton: false
          });

        });
      }

    });
  }

  // ========================
  // MODAL TASK
  // ========================
  openModal() {
    this.newTask = {
      id: 0,
      title: '',
      description: '',
      status: 'Pending',
      createdAt: new Date(),
      projectId: this.selectedProject.id,
      userId: undefined
    };

    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  createTask() {
    this.taskRepo.addTask(this.newTask).subscribe(() => {
      this.closeModal();
      this.loadTasks();
    });
  }

  // ========================
  //  USER
  // ========================
  loadUsers() {
    this.userRepo.getUsers().subscribe(users => {
      this.users = users;
    });
  }

  onUserChange(event: any) {
    if (event.target.value === 'create') {
      this.openUserModal();
      this.newTask.userId = undefined;
    }
  }

  // ========================
  //  MODAL USER
  // ========================
  openUserModal() {
    this.newUser = { name: '' };
    this.showUserModal = true;
  }

  closeUserModal() {
    this.showUserModal = false;
  }

  /*createUser() {
    this.userRepo.createUser(this.newUser).subscribe((user: any) => {
      this.users.push(user);
      this.newTask.userId = user.id;
      this.closeUserModal();
    });
  }*/
}