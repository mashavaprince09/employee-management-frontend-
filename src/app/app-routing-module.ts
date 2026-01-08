import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {EmployeeList} from './employee-list/employee-list';
import {CreateEmployee} from './create-employee/create-employee';
import {UpdateEmployee} from './update-employee/update-employee';

const routes: Routes = [
  {path: 'employees', component: EmployeeList},
  {path: '', redirectTo: 'employees', pathMatch: 'full'},
  {path: 'create-employee', component: CreateEmployee},
  {path: 'update-employee/:id', component: UpdateEmployee}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
