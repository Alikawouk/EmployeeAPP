import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  Employee,
  IDepartment,
  IDesignation,
  IEmployeeList,
} from '../models/emplyee';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  apiUrl: string = 'https://api.freeprojectapi.com/api/EmployeeApp/';
  constructor(private http: HttpClient) {}
  getAllEmployees(): Observable<IEmployeeList[]> {
    return this.http.get<IEmployeeList[]>(`${this.apiUrl}GetEmployees`);
  }

  createNewEmployee(obj: Employee): Observable<Employee> {
    return this.http.post<Employee>(`${this.apiUrl}CreateEmployee`, obj);
  }
  getAllDepartments(): Observable<IDepartment[]> {
    return this.http.get<IDepartment[]>(`${this.apiUrl}GetDepartments`);
  }
  getDesignationByDepId(depId: string): Observable<IDesignation[]> {
    return this.http.get<IDesignation[]>(
      `${this.apiUrl}GetDesignationsByDeptId?deptId=${depId}`
    );
  }
  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`${this.apiUrl}${id}`);
  }
  updateEmployee(obj: Employee): Observable<Employee> {
    return this.http.put<Employee>(
      `${this.apiUrl}UpdateEmployee?id=${obj.employeeId}`,
      obj
    );
  }
  DeleteEmployee(id: number) {
    return this.http.delete(`${this.apiUrl}DeleteEmployee?id=${id}`);
  }
}
