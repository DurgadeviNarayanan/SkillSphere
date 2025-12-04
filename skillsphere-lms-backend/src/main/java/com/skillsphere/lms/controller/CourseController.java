package com.skillsphere.lms.controller;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/courses")
public class CourseController {
    @GetMapping
    public List<String> getAllCourses() {
        return Arrays.asList("Java Basics", "Spring Boot", "ReactJS");
    }
}
