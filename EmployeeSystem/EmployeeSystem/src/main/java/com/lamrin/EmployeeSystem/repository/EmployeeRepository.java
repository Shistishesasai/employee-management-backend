package com.lamrin.EmployeeSystem.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.lamrin.EmployeeSystem.entity.Employee;

public interface EmployeeRepository extends JpaRepository<Employee, Integer> {
}
