import { DatePipe } from '@angular/common';
import { Employee, IEmployeeList } from '../../models/emplyee';
import { EmployeeService } from './../../services/employee.service';
import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  imports: [DatePipe],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList implements OnInit {
  employeService = inject(EmployeeService);
  router = inject(Router);
  employeList: IEmployeeList[] = [];
  ngOnInit(): void {
    this.getEmployees();
  }
  getEmployees() {
    this.employeService.getAllEmployees().subscribe((res: IEmployeeList[]) => {
      this.employeList = res;
    });
  }
  OnDelete(id: number) {
    const isDelete = confirm('are you sure you want to delete');
    if (isDelete) {
      this.employeService.DeleteEmployee(id).subscribe((res: any) => {
        alert('Employee Deleted');
        this.getEmployees();
      });
    }
  }
  OnEdit(id: number) {
    this.router.navigateByUrl('/edit-employee/' + id);
  }
}
