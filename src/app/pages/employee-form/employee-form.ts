import { FormsModule } from '@angular/forms';
import { Component, inject } from '@angular/core';
import { Employee, IDepartment, IDesignation } from '../../models/emplyee';
import { EmployeeService } from '../../services/employee.service';
import { AsyncPipe, NgFor } from '@angular/common';
import { Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  imports: [FormsModule, AsyncPipe, NgFor],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
  employeeService = inject(EmployeeService);
  activatedRoute = inject(ActivatedRoute);
  editEmpId: number = 0;
  employeeObj: Employee = new Employee();
  //observable
  deptList$: Observable<IDepartment[]> = new Observable<IDepartment[]>();
  designationList: IDesignation[] = [];
  constructor() {
    // debugger;
    this.deptList$ = this.employeeService.getAllDepartments();
    this.activatedRoute.params.subscribe((res: any) => {
      this.editEmpId = res.id;
    });
    if (this.editEmpId != 0) {
      this.GetEmployeeById();
    }
  }
  OnSaveEmployee() {
    //to debug code
    // debugger;
    this.employeeService.createNewEmployee(this.employeeObj).subscribe(
      (res: Employee) => {
        console.log(res);
        alert('Employee created ');
      },
      (error) => {
        alert('Api Error' + error.eror);
      }
    );
  }
  getDesignation() {
    this.employeeService
      .getDesignationByDepId(this.employeeObj.departmentId)
      .subscribe((res: IDesignation[]) => {
        this.designationList = res;
      });
  }
  GetEmployeeById() {
    this.employeeService
      .getEmployeeById(this.editEmpId)
      .subscribe((res: Employee) => {
        debugger;
        this.employeeObj = res;
        this.getDesignation();
      });
  }
  OnUpdate() {
    this.employeeService.updateEmployee(this.employeeObj).subscribe(
      (res: Employee) => {
        console.log(res);
        alert('Employee Updated ');
      },
      (error) => {
        alert('Api Error' + error.eror);
      }
    );
  }
}
