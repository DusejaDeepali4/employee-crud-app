package com.employee.service;
import java.util.*;

import com.employee.dto.EmployeeDTO;
import com.employee.poojo.Employee;

public interface EmployeeService {
  List<Employee> getallemployee();
  Employee getEmployeeById(Long id);
  String insertEmp(EmployeeDTO e);
  String updateEmp(EmployeeDTO e,Long eid);
  String deleteemployee(Long id);
  Optional<Employee> findEmployee(String ename);
}
