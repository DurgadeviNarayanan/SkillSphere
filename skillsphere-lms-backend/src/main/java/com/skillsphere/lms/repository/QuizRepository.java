package com.skillsphere.lms.repository;

import com.skillsphere.lms.model.Quiz;
import org.springframework.data.jpa.repository.JpaRepository;

public interface QuizRepository extends JpaRepository<Quiz, Long> {}
