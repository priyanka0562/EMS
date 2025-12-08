package com.ems.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "salary_details")
public class SalaryDetails {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private Double basic;       // FIXED
    private Double hra;         // FIXED
    private Double incentives;  // FIXED
    private Double bonus;       // FIXED
    private Double deductions;  // FIXED
    private Double netSalary;   // FIXED
    private String updatedAt;

    public SalaryDetails() {}

    public SalaryDetails(Double basic, Double hra, Double incentives,
                         Double bonus, Double deductions, Double netSalary, String updatedAt) {
        this.basic = basic;
        this.hra = hra;
        this.incentives = incentives;
        this.bonus = bonus;
        this.deductions = deductions;
        this.netSalary = netSalary;
        this.updatedAt = updatedAt;
    }

    // getters & setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public Double getBasic() { return basic; }
    public void setBasic(Double basic) { this.basic = basic; }

    public Double getHra() { return hra; }
    public void setHra(Double hra) { this.hra = hra; }

    public Double getIncentives() { return incentives; }
    public void setIncentives(Double incentives) { this.incentives = incentives; }

    public Double getBonus() { return bonus; }
    public void setBonus(Double bonus) { this.bonus = bonus; }

    public Double getDeductions() { return deductions; }
    public void setDeductions(Double deductions) { this.deductions = deductions; }

    public Double getNetSalary() { return netSalary; }
    public void setNetSalary(Double netSalary) { this.netSalary = netSalary; }

    public String getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(String updatedAt) { this.updatedAt = updatedAt; }
}
