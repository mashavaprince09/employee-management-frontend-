import {Component, OnInit} from '@angular/core';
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

  constructor(private employeeService: EmployeeService, private router: Router) {
  }

  private getEmployees(){
    this.employeeService.getEmployeesList().subscribe(data => {
    this.employees = data;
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
  this.employeeService.deleteEmployee(id).subscribe(data => {
    console.log(data);
    this.getEmployees();
  })
  }


}
