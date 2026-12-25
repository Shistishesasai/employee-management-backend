package com.lamrin.EmployeeSystem.controller;

import com.lamrin.EmployeeSystem.entity.Department;
import com.lamrin.EmployeeSystem.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/dpt")
public class DepartmentController {

    @Autowired
    DepartmentRepository repo;

    @GetMapping
    public List<Department> getDepartment(){
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Department> getDepartment(@PathVariable int id) {
        Optional<Department> obj = repo.findById(id);
        return obj.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public Department addDepartment(@RequestBody Department obj) {
        return repo.save(obj);
    }
}
