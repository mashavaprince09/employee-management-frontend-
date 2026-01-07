import {Component, OnInit} from '@angular/core';
import {Employee} from '../employee';
import {Observable} from 'rxjs';
import {EmployeeService} from '../employee-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-create-employee',
  standalone: false,
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css',
})
export class CreateEmployee implements OnInit{
  // @ts-ignore
  employee: Employee = new Employee();

  constructor(private employeeService: EmployeeService, private router: Router) {
  }

  ngOnInit():void{
  }

  saveEmployee(){
    this.employeeService.createEmployee(this.employee).subscribe(data => {
      console.log(data);
    },
      error => console.log(error))
  }

  goToEmployeeList(){
    this.router.navigate(['/employees'])
  }

  onSubmit() {
    console.log('Employee submitted:', this.employee);
    this.saveEmployee();
    this.goToEmployeeList();
  }

}
