import { Routes } from '@angular/router';
import { TodoPageComponent } from './presentation/pages/todo-page/todo-page';

export const todoRoutes: Routes = [
  {
    path: '',
    component: TodoPageComponent,
  },
];
