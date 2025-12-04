package com.skillsphere.lms.controller;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/videos")
public class VideoController {
    @GetMapping("/{courseId}")
    public String streamVideo(@PathVariable Long courseId) {
        return "Streaming video for course " + courseId;
    }
}
