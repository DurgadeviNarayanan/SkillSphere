package com.skillsphere.lms.service;

import com.skillsphere.lms.model.Quiz;
import com.skillsphere.lms.repository.QuizRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class QuizService {
    private final QuizRepository quizRepository;
    public QuizService(QuizRepository quizRepository) {
        this.quizRepository = quizRepository;
    }
    public List<Quiz> getAllQuizzes() {
        return quizRepository.findAll();
    }
}
