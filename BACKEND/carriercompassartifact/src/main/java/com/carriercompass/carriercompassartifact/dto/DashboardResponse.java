package com.carriercompass.carriercompassartifact.dto;

import java.util.List;

public class DashboardResponse {

    private String name;
    private boolean assessmentCompleted;
    private List<String> careerRecommendations;
    private List<String> badges;
    private int skillsCompleted;

    public DashboardResponse(
            String name,
            boolean assessmentCompleted,
            List<String> careerRecommendations,
            List<String> badges,
            int skillsCompleted
    ) {
        this.name = name;
        this.assessmentCompleted = assessmentCompleted;
        this.careerRecommendations = careerRecommendations;
        this.badges = badges;
        this.skillsCompleted = skillsCompleted;
    }

    public String getName() { return name; }
    public boolean isAssessmentCompleted() { return assessmentCompleted; }
    public List<String> getCareerRecommendations() { return careerRecommendations; }
    public List<String> getBadges() { return badges; }
    public int getSkillsCompleted() { return skillsCompleted; }
}
