package com.ems.controller;

import com.ems.dto.LoginRequest;
import com.ems.entity.Admin;
import com.ems.entity.Employee;
import com.ems.repo.AdminRepository;
import com.ems.repo.EmployeeRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
//@CrossOrigin("*")
public class AuthController {

    private final AdminRepository adminRepo;
    private final EmployeeRepository empRepo;

    public AuthController(AdminRepository adminRepo, EmployeeRepository empRepo) {
        this.adminRepo = adminRepo;
        this.empRepo = empRepo;
    }

    // -----------------------
    // EMPLOYEE REGISTER
    // -----------------------
    @PostMapping("/employee/register")
    public Employee registerEmployee(@RequestBody Employee emp) {
        return empRepo.save(emp);
    }

    // -----------------------
    // EMPLOYEE LOGIN
    // -----------------------
    @PostMapping("/employee/login")
    public Employee employeeLogin(@RequestBody LoginRequest req) {
        Employee emp = empRepo.findByEmail(req.getEmail());
        if (emp != null && emp.getPassword().equals(req.getPassword())) {
            return emp;
        }
        return null;
    }

    // -----------------------
    // ADMIN REGISTER  🚀 ADDED
    // -----------------------
    @PostMapping("/admin/register")
    public Admin registerAdmin(@RequestBody Admin admin) {

        Admin exists = adminRepo.findByEmail(admin.getEmail());
        if (exists != null) {
            return null; // Already exists
        }

        return adminRepo.save(admin);
    }

    // -----------------------
    // ADMIN LOGIN
    // -----------------------
    @PostMapping("/admin/login")
    public Admin adminLogin(@RequestBody LoginRequest req) {
        Admin admin = adminRepo.findByEmail(req.getEmail());
        if (admin != null && admin.getPassword().equals(req.getPassword())) {
            return admin;
        }
        return null;
    }
}
