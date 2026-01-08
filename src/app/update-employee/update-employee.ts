import {Component, OnInit} from '@angular/core';
import {Employee} from '../employee';
import {EmployeeService} from '../employee-service';
import {ActivatedRoute, Router} from '@angular/router';
import {ChangeDetectorRef} from '@angular/core';

@Component({
  selector: 'app-update-employee',
  standalone: false,
  templateUrl: './update-employee.html',
  styleUrl: './update-employee.css',
})
export class UpdateEmployee implements OnInit{
  employee: Employee = new Employee();
  id!: number;

  constructor(private employeeService: EmployeeService,
              private route: ActivatedRoute,
              private router: Router,
              private cdr: ChangeDetectorRef) {
  }

  ngOnInit(): void{
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.employeeService.getEmployeeById(this.id).subscribe({
      next: (data) => {this.employee = data;
      this.cdr.detectChanges();
      },
      error: (error) => console.log(error)
    })
  }

  onSubmit() {
    this.employeeService.updateEmployee(this.id, this.employee).subscribe({
      next: (data) => this.goToEmployeeList(),
      error: (error) => console.log(error)
    });
  }

  goToEmployeeList(){
    this.router.navigate(['/employees'])
  }
}
