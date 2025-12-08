package com.ems.service;

import com.ems.entity.Employee;
import com.ems.entity.SalaryDetails;
import com.ems.entity.SalaryHistory;
import com.ems.repo.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SalaryService {

    private final EmployeeRepository empRepo;

    public SalaryService(EmployeeRepository empRepo) {
        this.empRepo = empRepo;
    }

    /**
     * Update salary details and salary history for an employee.
     */
    public Employee updateSalary(String empId, SalaryDetails salaryDetails, List<SalaryHistory> history) {
        Employee emp = empRepo.findById(empId).orElse(null);
        if (emp == null) return null;

        emp.setSalaryDetails(salaryDetails);
        emp.setSalaryHistory(history);
        // Also you might want to store netSalary into top-level netSalary (if you add that field)
        return empRepo.save(emp);
    }
}
