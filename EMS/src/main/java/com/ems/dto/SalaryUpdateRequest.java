package com.ems.dto;

import com.ems.entity.SalaryDetails;
import com.ems.entity.SalaryHistory;

import java.util.List;

public class SalaryUpdateRequest {

    private SalaryDetails salaryDetails;
    private List<SalaryHistory> salaryHistory;

    public SalaryUpdateRequest() {}

    public SalaryDetails getSalaryDetails() {
        return salaryDetails;
    }

    public void setSalaryDetails(SalaryDetails salaryDetails) {
        this.salaryDetails = salaryDetails;
    }

    public List<SalaryHistory> getSalaryHistory() {
        return salaryHistory;
    }

    public void setSalaryHistory(List<SalaryHistory> salaryHistory) {
        this.salaryHistory = salaryHistory;
    }
}
