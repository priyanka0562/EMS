package com.ems.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

@Entity
public class SalaryHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String date;
    private String time;
    private String month;
    private double amount;

    // 🔥 ADD THIS (VERY IMPORTANT)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id")
    @JsonIgnore
    private Employee employee;

    public SalaryHistory() {}

    public SalaryHistory(String date, String time, String month, double amount) {
        this.date = date;
        this.time = time;
        this.month = month;
        this.amount = amount;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDate() {
        return date;
    }

    public void setDate(String date) {
        this.date = date;
    }

    public String getTime() {
        return time;
    }

    public void setTime(String time) {
        this.time = time;
    }

    public String getMonth() {
        return month;
    }

    public void setMonth(String month) {
        this.month = month;
    }

    public double getAmount() {
        return amount;
    }

    public void setAmount(double amount) {
        this.amount = amount;
    }

    // Getter & Setter for employee
    public Employee getEmployee() {
        return employee;
    }

    public void setEmployee(Employee employee) {
        this.employee = employee;
    }

    @Override
    public String toString() {
        return "SalaryHistory [id=" + id + ", date=" + date + ", time=" + time + 
               ", month=" + month + ", amount=" + amount + "]";
    }
}
