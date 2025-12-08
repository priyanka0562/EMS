package com.ems.service;

import com.ems.entity.Employee;
import com.ems.repo.EmployeeRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository repo;

    public EmployeeService(EmployeeRepository repo) {
        this.repo = repo;
    }

    public List<Employee> getAll() {
        return repo.findAll();
    }

    public Employee get(String id) {
        return repo.findById(id).orElse(null);
    }

    public Employee save(Employee e) {
        return repo.save(e);
    }

    public void delete(String id) {
        repo.deleteById(id);
    }

    public Employee login(String email, String password) {
        Employee emp = repo.findByEmail(email);
        if (emp != null && emp.getPassword().equals(password)) {
            return emp;
        }
        return null;
    }
}
