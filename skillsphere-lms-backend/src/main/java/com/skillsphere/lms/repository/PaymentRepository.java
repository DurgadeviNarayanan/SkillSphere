package com.skillsphere.lms.repository;

import com.skillsphere.lms.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {}
