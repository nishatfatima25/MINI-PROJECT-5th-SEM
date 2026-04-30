package com.carriercompass.carriercompassartifact.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.carriercompass.carriercompassartifact.dto.AssessmentRequest;
import com.carriercompass.carriercompassartifact.service.UserService;

@RestController
@RequestMapping("/api/assessment")
public class AssessmentController {

    private final UserService userService;

    public AssessmentController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/submit")
    public ResponseEntity<String> submitAssessment(
            @RequestBody AssessmentRequest request) {

        userService.submitAssessment(request.getCareerRecommendations());
        return ResponseEntity.ok("Assessment submitted");
    }
}
