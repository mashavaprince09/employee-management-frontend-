import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Employee} from '../employee';
import {EmployeeService} from '../employee-service';
import {Router} from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit{
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService, private router: Router, private cdr: ChangeDetectorRef) {
  }

  private getEmployees(){
    this.employeeService.getEmployeesList().subscribe({
      next: (data) => {this.employees = data;
      this.cdr.detectChanges();
      },
      error: (error) => console.log(error),
      complete: () => {
        console.log('All employees retrieved');
      }
    });
  }

  ngOnInit() {
    console.log('EmployeeList initialized')
    this.getEmployees();
  }

  updateEmployee(id: number){
    this.router.navigate(['update-employee',id]);
  }

  deleteEmployee(id: number){
    this.employeeService.deleteEmployee(id).subscribe({
      next: (data) => {
        console.log(data);
        this.getEmployees();
      },
      error: (error) => console.log(error),
      complete: () => {
        console.log('Employee deleted');
      }
    });
  }

  employeeDetails(id: number){
    this.router.navigate(['employee-details',id]);
  }


}
