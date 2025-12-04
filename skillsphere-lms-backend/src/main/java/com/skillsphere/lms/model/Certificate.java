package com.skillsphere.lms.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Certificate {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long userId;
    private Long courseId;
    private String pdfUrl;
}
