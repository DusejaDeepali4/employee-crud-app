package com.employee.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.employee.dto.EmployeeDTO;
import com.employee.exception.CustomException;
import com.employee.poojo.Employee;
import com.employee.service.EmployeeServiceImpl;

@CrossOrigin("http://localhost:3000")
@RestController
@RequestMapping("/employee")
public class EmployeeController {
	@Autowired
	private EmployeeServiceImpl eservice;
	public EmployeeController() {
		System.out.println("In Constructor of "+getClass());
	}
@GetMapping("/allemployee")
public ResponseEntity<?> GetAllEmployee(){
	System.out.println(eservice.getallemployee());
	List<Employee> ee=eservice.getallemployee();
	if(ee.isEmpty()) {
		return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
	}
	return ResponseEntity.ok(ee);
}
@GetMapping("/getemployee/{id}")
public ResponseEntity<?> GetMovieByID(@PathVariable Long id){
	Employee ee=eservice.getEmployeeById(id);
	if(ee==null) {
		return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
	}
	return ResponseEntity.ok(ee);
}

@PostMapping("/addemployee")
public ResponseEntity<?> AddMovie(@RequestBody EmployeeDTO ee){
	try {
		String s=eservice.insertEmp(ee);
		return ResponseEntity.ok(s);
	}catch(RuntimeException j) {
		throw j;
	}
}
@PutMapping("/updatemployee/{id}")
public ResponseEntity<?> UpdateMovie(@PathVariable Long id,@RequestBody EmployeeDTO mm){
	try {
		String s=eservice.updateEmp(mm, id);
		return ResponseEntity.ok(s);
	}catch(RuntimeException e) {
		throw new CustomException("Cannot update,check for id of employee");
	}
}
@DeleteMapping("/deletemployee/{id}")
public ResponseEntity<?> deletemovie(@PathVariable Long id){
	try {
		return ResponseEntity.ok(eservice.deleteemployee(id));
	}catch(RuntimeException e) {
		throw new CustomException("Cannot Delete Employee!!");
	}
}
@GetMapping("/search/{query}")
public ResponseEntity<?> searchEmployee(@PathVariable String query) {
    Optional<Employee> ee = eservice.findEmployee(query);
    if (ee.isEmpty()) {
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build(); 
    }
    return ResponseEntity.ok(ee);  // Return list of movies
}
}
