package com.employee.dao;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.employee.poojo.Employee;
@Repository
public interface EmployeeDao extends JpaRepository<Employee,Long> {
Optional<Employee> findByEname(String ename);
}
