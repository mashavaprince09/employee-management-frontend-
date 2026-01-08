import {Component, OnInit} from '@angular/core';
import {Employee} from '../employee';
import {ActivatedRoute} from '@angular/router';
import {EmployeeService} from '../employee-service';
import {ChangeDetectorRef} from '@angular/core';

@Component({
  selector: 'app-employee-details',
  standalone: false,
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails implements OnInit {
  id!: number;
  employee!: Employee;

  constructor(private route: ActivatedRoute, private employeeService: EmployeeService, private cdr: ChangeDetectorRef) {
  }

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.employee = new Employee();
    this.employeeService.getEmployeeById(this.id).subscribe({
      next: (data) => {this.employee = data;
      this.cdr.detectChanges();
      },
      error: (error) => console.log(error),
      complete: () => {
        console.log("Employee details retrieved: ",this.employee);
      }
    });
  }
}

