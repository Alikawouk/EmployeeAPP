import { Routes } from '@angular/router';
import { EmployeeList } from './pages/employee-list/employee-list';
import { NotFound } from './pages/not-found/not-found';
import { EmployeeForm } from './pages/employee-form/employee-form';

export const routes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  { path: 'list', component: EmployeeList },
  { path: 'new-employee', component: EmployeeForm },
  { path: 'edit-employee/:id', component: EmployeeForm },
  { path: '**', component: NotFound },
];
