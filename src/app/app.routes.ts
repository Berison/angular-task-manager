import { Routes } from '@angular/router';
import { EmailGuard } from './routes/tasks/tasks.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full',
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./routes/tasks/tasks.component').then((m) => m.TasksComponent),
    canActivate: [EmailGuard],
  },
];
