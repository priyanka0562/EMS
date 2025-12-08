package com.ems.controller;

import com.ems.dto.SalaryUpdateRequest;
import com.ems.entity.Employee;
import com.ems.entity.SalaryDetails;
import com.ems.entity.SalaryHistory;
import com.ems.repo.EmployeeRepository;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/employees")
@CrossOrigin(origins = "http://localhost:5173")  // Vite frontend
public class SalaryController {

    private final EmployeeRepository repo;

    public SalaryController(EmployeeRepository repo) {
        this.repo = repo;
    }

    // ----------- UPDATE SALARY + HISTORY ----------
    @PatchMapping("/{id}")
    public Employee updateSalary(
            @PathVariable String id,
            @RequestBody SalaryUpdateRequest request) {

        Employee emp = repo.findById(id).orElse(null);
        if (emp == null) return null;

        // ---------- SALARY DETAILS ----------
        SalaryDetails newDetails = request.getSalaryDetails();
        if (newDetails != null) {
            SalaryDetails current = emp.getSalaryDetails();

            if (current == null) {
                emp.setSalaryDetails(newDetails);   // first time
            } else {
                current.setBasic(newDetails.getBasic());
                current.setHra(newDetails.getHra());
                current.setIncentives(newDetails.getIncentives());
                current.setBonus(newDetails.getBonus());
                current.setDeductions(newDetails.getDeductions());
                current.setNetSalary(newDetails.getNetSalary());
                current.setUpdatedAt(newDetails.getUpdatedAt());
            }
        }

        // ---------- SALARY HISTORY ----------
        List<SalaryHistory> incoming = request.getSalaryHistory();
        if (incoming != null && !incoming.isEmpty()) {

            List<SalaryHistory> existingHistory = emp.getSalaryHistory();
            if (existingHistory == null) {
                existingHistory = new ArrayList<>();
            }

            // Only save NEW entries (last one React added)
            for (SalaryHistory h : incoming) {
                if (h.getId() == null) {  // only new history entries
                    h.setEmployee(emp);
                    existingHistory.add(h);
                }
            }

            emp.setSalaryHistory(existingHistory);
        }

        return repo.save(emp);
    }
}
