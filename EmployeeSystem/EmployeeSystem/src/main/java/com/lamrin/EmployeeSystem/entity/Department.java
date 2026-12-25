package com.lamrin.EmployeeSystem.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
@Entity
public class Department {
    @Id
    int id;
    String name;
    int empNo;
    int stdNo;

    public int getId(){return id;}
    public void setId(int id){this.id=id;}

    public String getName(){return name;}
    public void setName(String name){this.name=name;}

    public int getEmpNo(){return empNo;}
    public void setEmpNo(int empNo){this.empNo = empNo;}

    public int getStdNo(){return stdNo;}
    public void setStdNo(int stdNo){this.stdNo = stdNo;}

}
