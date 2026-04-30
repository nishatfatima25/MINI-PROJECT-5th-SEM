package com.carriercompass.carriercompassartifact.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.carriercompass.carriercompassartifact.dto.DashboardResponse;
import com.carriercompass.carriercompassartifact.dto.LoginRequest;
import com.carriercompass.carriercompassartifact.dto.LoginResponse;
import com.carriercompass.carriercompassartifact.dto.SignupRequest;
import com.carriercompass.carriercompassartifact.entity.Counsellor;
import com.carriercompass.carriercompassartifact.entity.Role;
import com.carriercompass.carriercompassartifact.entity.User;
import com.carriercompass.carriercompassartifact.repository.CounsellorRepository;
import com.carriercompass.carriercompassartifact.repository.UserRepository;
import com.carriercompass.carriercompassartifact.security.JwtUtil;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private CounsellorRepository counsellorRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    public String signup(SignupRequest request) {

        if (request.getRole() == Role.STUDENT) {

            if (userRepository.existsByEmail(request.getEmail())) {
                throw new RuntimeException("Email already exists");
            }

            User user = new User();
            user.setName(request.getName());
            user.setEmail(request.getEmail());
            user.setPassword(passwordEncoder.encode(request.getPassword()));
            user.setRole(Role.STUDENT);

            userRepository.save(user);
            return "Student signup successful";
        }

        if (request.getRole() == Role.COUNSELLOR) {

            if (counsellorRepository.existsByEmail(request.getEmail())) {
                throw new RuntimeException("Email already exists");
            }

            Counsellor counsellor = new Counsellor();
            counsellor.setName(request.getName());
            counsellor.setEmail(request.getEmail());
            counsellor.setPassword(passwordEncoder.encode(request.getPassword()));
            counsellor.setSpecialization(request.getSpecialization());
            counsellor.setExperience(request.getExperience());
            counsellor.setBio(request.getBio());

            counsellorRepository.save(counsellor);
            return "Counsellor signup successful";
        }

        throw new RuntimeException("Invalid role");
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String token = jwtUtil.generateToken(
                user.getEmail(),
                user.getRole().name()
        );

        return new LoginResponse(
                token,
                user.getRole().name(),
                user.getName()
        );
    }

    public DashboardResponse getDashboardData() {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return new DashboardResponse(
                user.getName(),
                user.isAssessmentCompleted(),
                user.getCareerRecommendations(),
                user.getBadges(),
                user.getSkillsCompleted()
        );
    }

    public void submitAssessment(List<String> recommendations) {

        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setAssessmentCompleted(true);
        user.setCareerRecommendations(recommendations);

        if (!user.getBadges().contains("Assessment Complete")) {
            user.getBadges().add("Assessment Complete");
        }

        userRepository.save(user);
    }
}
