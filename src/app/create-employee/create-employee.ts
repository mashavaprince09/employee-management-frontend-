import {Component, OnInit} from '@angular/core';
import {Employee} from '../employee';
import {EmployeeService} from '../employee-service';
import {Router} from '@angular/router';
import {ChangeDetectorRef} from '@angular/core';

@Component({
  selector: 'app-create-employee',
  standalone: false,
  templateUrl: './create-employee.html',
  styleUrl: './create-employee.css',
})
export class CreateEmployee implements OnInit{
  employee: Employee = new Employee();

  constructor(private employeeService: EmployeeService, private router: Router, private cdr: ChangeDetectorRef) {
  }

  ngOnInit():void{
  }

  saveEmployee(): void {
    this.employeeService.createEmployee(this.employee).subscribe({
      next: (response) => {
        console.log('Employee saved successfully:', response);
        this.goToEmployeeList();
      },
      error: (error) => {
        console.error('Error saving employee:', error);
      }
    });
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
