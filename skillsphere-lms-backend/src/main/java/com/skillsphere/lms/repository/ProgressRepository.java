package com.skillsphere.lms.repository;

import com.skillsphere.lms.model.Progress;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProgressRepository extends JpaRepository<Progress, Long> {}
