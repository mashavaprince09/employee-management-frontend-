import { Component } from '@angular/core';
import {Employee} from '../employee';

@Component({
  selector: 'app-update-employee',
  standalone: false,
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css',
})
export class UpdateEmployee {
  // @ts-ignore
  employee: Employee = new Employee();

  onSubmit() {

  }
}
