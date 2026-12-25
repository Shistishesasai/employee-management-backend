package com.lamrin.EmployeeSystem.controller;

import com.lamrin.EmployeeSystem.entity.Employee;
import com.lamrin.EmployeeSystem.entity.Department;
import com.lamrin.EmployeeSystem.repository.DepartmentRepository;
import com.lamrin.EmployeeSystem.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/emp")
public class EmployeeController {
	@Autowired
	EmployeeRepository repo;

	@Autowired
	DepartmentRepository departmentRepo;

	@PostMapping
	public ResponseEntity<?> addEmployee(@RequestBody Employee obj){
		attachDepartment(obj);
		Employee saved = repo.save(obj);
		return ResponseEntity.status(HttpStatus.CREATED).body(saved);
	}

	@GetMapping
	public ResponseEntity<List<Employee>> getEmployees(){
		List<Employee> list = repo.findAll();
		return ResponseEntity.status(HttpStatus.OK).body(list);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Employee> getEmployee(@PathVariable int id) {
		Optional<Employee> obj = repo.findById(id);
		return obj.map(ResponseEntity::ok)
				.orElseGet(() -> ResponseEntity.notFound().build());
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> updateEmployee(@PathVariable int id, @RequestBody Employee obj) {
		if (!repo.existsById(id)) {
			return ResponseEntity.notFound().build();
		}
		obj.setId(id);
		attachDepartment(obj);
		return ResponseEntity.ok(repo.save(obj));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteEmployee(@PathVariable int id) {
		if (!repo.existsById(id)) {
			return ResponseEntity.notFound().build();
		}

		repo.deleteById(id);
		return ResponseEntity.noContent().build();
	}

	private void attachDepartment(Employee employee) {
		if (employee.getDepartment() == null) {
			return;
		}
		int departmentId = employee.getDepartment().getId();
		if (!departmentRepo.existsById(departmentId)) {
			Department newDepartment = new Department();
			newDepartment.setId(departmentId);
			newDepartment.setName("Department " + departmentId);
			departmentRepo.save(newDepartment);
		}
		employee.setDepartment(departmentRepo.getReferenceById(departmentId));
	}
}
