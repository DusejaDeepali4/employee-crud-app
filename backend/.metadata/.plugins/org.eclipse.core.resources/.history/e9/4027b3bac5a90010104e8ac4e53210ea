package com.employee.service;
import java.util.List;
import java.util.Optional;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.employee.dao.EmployeeDao;
import com.employee.dto.EmployeeDTO;
import com.employee.poojo.Employee;
@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService{

	@Autowired
	private EmployeeDao edao;
	@Autowired
	private ModelMapper mapper;
	
	public List<Employee> getallemployee() {
		return edao.findAll();
	}
	public Employee getEmployeeById(Long id) {
		return (Employee) edao.findById(id).orElseThrow();
	}
	public String insertEmp(EmployeeDTO e) {
		Employee ee=mapper.map(e, Employee.class);
		Optional<Employee> existing=edao.findByEname(ee.getEname());
		if(existing.isPresent()) {
			return "Employee with this name already exist";
		}
		else {
			edao.save(ee);
			return "Added successfully";
		}
	}

	public String updateEmp(EmployeeDTO e, Long eid) {
		if(edao.existsById(eid)) {
			Employee ee=mapper.map(e, Employee.class);
			ee.setEid(eid);
			Employee ee1=(Employee) edao.save(ee);
			if(ee1==null)
				return "Nullable Value not allowed";
			return "Updated successfully!";
		}
		return "Unable to update";
	}
	public String deleteemployee(Long id) {
		if(edao.existsById(id)) {
			edao.deleteById(id);
			return "Deleted Successfully!";
		}
		return "Unable to delete it!";
	}

	public Optional<Employee> findEmployee(String ename) {
		return edao.findByEname(ename);
	}

}
