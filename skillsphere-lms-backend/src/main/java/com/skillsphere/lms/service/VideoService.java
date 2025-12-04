package com.skillsphere.lms.service;

import com.skillsphere.lms.model.Video;
import com.skillsphere.lms.repository.VideoRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class VideoService {
    private final VideoRepository videoRepository;
    public VideoService(VideoRepository videoRepository) {
        this.videoRepository = videoRepository;
    }
    public List<Video> getAllVideos() {
        return videoRepository.findAll();
    }
}
