package com.ems.service;

import com.ems.entity.Admin;
import com.ems.repo.AdminRepository;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final AdminRepository adminRepo;

    public AdminService(AdminRepository adminRepo) {
        this.adminRepo = adminRepo;
    }

    public Admin register(Admin admin) {
        return adminRepo.save(admin);
    }

    public Admin findByEmail(String email) {
        return adminRepo.findByEmail(email);
    }

    public boolean authenticate(String email, String password) {
        Admin a = adminRepo.findByEmail(email);
        return a != null && a.getPassword().equals(password);
    }
}
