package com.ems.entity;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "employees")
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String firstname;
    private String lastname;
    private String email;
    private String password;
    private String phone;
    private String gender;
    private int age;
    private String address;
    private String nationality;
    private String profilePic;

    // frontend uses emp.department as string
    private String department;

    // ---------- SALARY DETAILS ----------
    @OneToOne(cascade = CascadeType.ALL, orphanRemoval = true)
    @JoinColumn(name = "salary_details_id")
    private SalaryDetails salaryDetails;

    // ---------- SALARY HISTORY ----------
    @OneToMany(
            mappedBy = "employee",
            cascade = CascadeType.ALL,
            orphanRemoval = true,
            fetch = FetchType.EAGER   // important because open-in-view=false
    )
    private List<SalaryHistory> salaryHistory = new ArrayList<>();

    public Employee() {}

    public Employee(String firstname, String lastname, String email, String password, String phone,
                    String gender, int age, String address, String nationality, String profilePic,
                    String department, SalaryDetails salaryDetails, List<SalaryHistory> salaryHistory) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.gender = gender;
        this.age = age;
        this.address = address;
        this.nationality = nationality;
        this.profilePic = profilePic;
        this.department = department;
        this.salaryDetails = salaryDetails;
        this.salaryHistory = salaryHistory;
    }

    // ---------------- GETTERS & SETTERS ----------------

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getFirstname() { return firstname; }
    public void setFirstname(String firstname) { this.firstname = firstname; }

    public String getLastname() { return lastname; }
    public void setLastname(String lastname) { this.lastname = lastname; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public int getAge() { return age; }
    public void setAge(int age) { this.age = age; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getNationality() { return nationality; }
    public void setNationality(String nationality) { this.nationality = nationality; }

    public String getProfilePic() { return profilePic; }
    public void setProfilePic(String profilePic) { this.profilePic = profilePic; }

    public String getDepartment() { return department; }
    public void setDepartment(String department) { this.department = department; }

    public SalaryDetails getSalaryDetails() { return salaryDetails; }
    public void setSalaryDetails(SalaryDetails salaryDetails) {
        this.salaryDetails = salaryDetails;
    }

    public List<SalaryHistory> getSalaryHistory() { return salaryHistory; }
    public void setSalaryHistory(List<SalaryHistory> salaryHistory) {
        this.salaryHistory = salaryHistory;
    }

    // helper for adding a history entry if needed
    public void addHistory(SalaryHistory history) {
        history.setEmployee(this);
        this.salaryHistory.add(history);
    }

    @Override
    public String toString() {
        return "Employee [id=" + id + ", firstname=" + firstname + ", lastname=" + lastname +
                ", email=" + email + ", department=" + department + "]";
    }
}
