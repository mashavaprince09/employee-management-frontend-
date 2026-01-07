import {Component, OnInit} from '@angular/core';
import {Employee} from '../employee';
import {EmployeeService} from '../employee-service';

@Component({
  selector: 'app-employee-list',
  standalone: false,
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit{
  employees: Employee[] = [];

  constructor(private employeeService: EmployeeService) {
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


}
