package com.skillsphere.lms.service;

import com.skillsphere.lms.model.Certificate;
import com.skillsphere.lms.repository.CertificateRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class CertificateService {
    private final CertificateRepository certificateRepository;
    public CertificateService(CertificateRepository certificateRepository) {
        this.certificateRepository = certificateRepository;
    }
    public List<Certificate> getAllCertificates() {
        return certificateRepository.findAll();
    }
}
