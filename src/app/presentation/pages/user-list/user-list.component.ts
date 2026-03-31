import { Component, OnInit } from '@angular/core';
import { UserHttpRepository } from '../../../infrastructure/repositories/user.http.repository';
import { User } from '../../../core/models/user';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, NgFor, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {

  users: User[] = [];

  constructor(private repoUser: UserHttpRepository) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers() {
    this.repoUser.getUsers().subscribe(res => {
      this.users = res;
    });
  }

  editUser(user: User) {
    console.log('Editar usuario', user);
  }

  deleteUser(user: User) {
    console.log('Eliminar usuario', user);

    /*this.repoUser.deleteUser(user.id).subscribe(() => {
      this.loadUsers(); 
    });*/
  }

  isFormOpen = false;

  newUser: User = {
    id: 0,
    name: '',
    email: ''
  };

  openUserForm() {
    this.isFormOpen = true;
  }

  closeUserForm() {
    this.isFormOpen = false;

    this.newUser = {
      id: 0,
      name: '',
      email: ''
    };
  }

  createUser() {
    if (!this.newUser.name.trim() || !this.newUser.email.trim()) {
      alert('Todos los campos son obligatorios');
      return;
    }

    this.repoUser.addUser(this.newUser).subscribe(() => {
      this.loadUsers();
      this.closeUserForm();
    });
  }
}