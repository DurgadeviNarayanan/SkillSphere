package com.skillsphere.lms.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/quizzes")
public class QuizController {
    @GetMapping("/{courseId}")
    public List<String> getQuiz(@PathVariable Long courseId) {
        return Arrays.asList("Q1: ...", "Q2: ...");
    }
}
