package com.skillsphere.lms.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/enrollments")
public class EnrollmentController {
    @PostMapping
    public String enroll(@RequestParam Long courseId, @RequestParam Long userId) {
        return "User " + userId + " enrolled in course " + courseId;
    }
}
