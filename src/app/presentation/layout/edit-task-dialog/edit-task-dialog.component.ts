import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserHttpRepository } from '../../../infrastructure/repositories/user.http.repository';

@Component({
  selector: 'app-edit-task-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-task-dialog.component.html',
  styleUrls: ['./edit-task-dialog.component.css']
})
export class EditTaskDialogComponent implements OnInit {

  task: any;
  users: any[] = [];

  constructor(
    public dialogRef: MatDialogRef<EditTaskDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private userRepo: UserHttpRepository
  ) {
    this.task = { ...data.task }; 
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.userRepo.getUsers().subscribe(users => {
      this.users = users;
    });
  }

  save() {
    if (!this.task.title) return;
    this.dialogRef.close(this.task);
  }

  close() {
    this.dialogRef.close();
  }
}