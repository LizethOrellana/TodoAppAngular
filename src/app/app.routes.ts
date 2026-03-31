import { Routes } from '@angular/router';
import { KanbanComponent } from './presentation/pages/kanban/kanban.component';
import { TaskListComponent } from './presentation/pages/task-list/task-list.component';
import { UserListComponent } from './presentation/pages/user-list/user-list.component';
import { ProjectListComponent } from './presentation/pages/project-list/project-list.component';

export const routes: Routes = [
    { path: '', component: KanbanComponent },
    { path: 'tasks', component: TaskListComponent },
    { path: 'users', component: UserListComponent },
    { path: 'projects', component: ProjectListComponent }
];
