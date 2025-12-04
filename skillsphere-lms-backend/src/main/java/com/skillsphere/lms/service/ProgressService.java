package com.skillsphere.lms.service;

import com.skillsphere.lms.model.Progress;
import com.skillsphere.lms.repository.ProgressRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProgressService {
    private final ProgressRepository progressRepository;
    public ProgressService(ProgressRepository progressRepository) {
        this.progressRepository = progressRepository;
    }
    public List<Progress> getAllProgress() {
        return progressRepository.findAll();
    }
}
