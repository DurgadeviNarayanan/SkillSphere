package com.skillsphere.lms.repository;

import com.skillsphere.lms.model.Certificate;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CertificateRepository extends JpaRepository<Certificate, Long> {}
