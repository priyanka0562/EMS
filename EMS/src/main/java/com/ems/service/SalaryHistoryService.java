package com.ems.service;

import com.ems.entity.SalaryHistory;
import com.ems.repo.SalaryHistoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SalaryHistoryService {

    private final SalaryHistoryRepository repo;

    public SalaryHistoryService(SalaryHistoryRepository repo) {
        this.repo = repo;
    }

    public List<SalaryHistory> getAll() {
        return repo.findAll();
    }

    public SalaryHistory add(SalaryHistory s) {
        return repo.save(s);
    }
}
