package com.ems.repo;

import com.ems.entity.SalaryDetails;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SalaryDetailsRepository extends JpaRepository<SalaryDetails, String> {
}
