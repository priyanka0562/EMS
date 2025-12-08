package com.ems.controller;

import com.ems.entity.Employee;
import com.ems.entity.SalaryDetails;
import com.ems.repo.EmployeeRepository;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/employees")
@CrossOrigin(origins = "http://localhost:5173")   // React Vite port
public class EmployeeController {

    private final EmployeeRepository repo;

    public EmployeeController(EmployeeRepository repo) {
        this.repo = repo;
    }

    // ============================
    // ADD EMPLOYEE  (POST)
    // ============================
    @PostMapping
    public Employee addEmployee(@RequestBody Employee emp) {

        // Force insert (ignore id from frontend)
        emp.setId(null);

        if (emp.getSalaryDetails() != null) {
            emp.getSalaryDetails().setId(null);
        }

        return repo.save(emp);
    }

    // ============================
    // GET ALL EMPLOYEES (GET)
    // ============================
    @GetMapping
    public List<Employee> getAll() {
        return repo.findAll();
    }

    // ============================
    // GET ONE EMPLOYEE (GET)
    // ============================
    @GetMapping("/{id}")
    public Employee getOne(@PathVariable String id) {
        return repo.findById(id).orElse(null);
    }

    // ============================
    // UPDATE EMPLOYEE (PUT)
    // ============================
    @PutMapping("/{id}")
    public Employee updateEmployee(
            @PathVariable String id,
            @RequestBody Employee updated) {

        Employee existing = repo.findById(id).orElse(null);
        if (existing == null) {
            return null;
        }

        // ---------- Update basic profile fields ----------
        existing.setFirstname(updated.getFirstname());
        existing.setLastname(updated.getLastname());
        existing.setEmail(updated.getEmail());
        existing.setPhone(updated.getPhone());
        existing.setGender(updated.getGender());
        existing.setAge(updated.getAge());
        existing.setAddress(updated.getAddress());
        existing.setNationality(updated.getNationality());
        existing.setDepartment(updated.getDepartment());
        existing.setProfilePic(updated.getProfilePic());

        // ---------- Salary update only if salary sent ----------
        SalaryDetails newS = updated.getSalaryDetails();
        SalaryDetails oldS = existing.getSalaryDetails();

        if (newS != null) {           // Only update salary if frontend sends it
            if (oldS == null) {       // First time adding salary
                newS.setId(null);
                existing.setSalaryDetails(newS);
            } else {                  // Modify existing salary details
                oldS.setBasic(newS.getBasic());
                oldS.setHra(newS.getHra());
                oldS.setIncentives(newS.getIncentives());
                oldS.setBonus(newS.getBonus());
                oldS.setDeductions(newS.getDeductions());
                oldS.setNetSalary(newS.getNetSalary());
                oldS.setUpdatedAt(newS.getUpdatedAt());
            }
        }

        return repo.save(existing);
    }

    // ============================
    // DELETE EMPLOYEE (DELETE)
    // ============================
    @DeleteMapping("/{id}")
    public void deleteEmployee(@PathVariable String id) {
        repo.deleteById(id);
    }
}
