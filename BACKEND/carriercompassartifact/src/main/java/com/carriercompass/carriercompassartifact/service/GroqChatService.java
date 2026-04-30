package com.carriercompass.carriercompassartifact.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class GroqChatService {

    private final RestTemplate restTemplate = new RestTemplate();
    private final String apiKey;

    public GroqChatService(
            @Value("${groq.api.key}") String apiKey
    ) {
        this.apiKey = apiKey;
    }

    public String getReply(String userMessage) {

        String url = "https://api.groq.com/openai/v1/chat/completions";

        Map<String, Object> body = new HashMap<>();
        body.put("model", "llama-3.3-70b-versatile");

        body.put("messages", List.of(
            Map.of(
                "role", "system",
                "content",
                "You are an AI Career Mentor. Give clear, practical, student-friendly advice."
            ),
            Map.of(
                "role", "user",
                "content", userMessage
            )
        ));

        body.put("temperature", 0.7);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        HttpEntity<Map<String, Object>> request =
                new HttpEntity<>(body, headers);

        try {
            ResponseEntity<Map> response =
                    restTemplate.postForEntity(url, request, Map.class);

            Map<String, Object> responseBody = response.getBody();

            List<Map> choices =
                    (List<Map>) responseBody.get("choices");

            Map message =
                    (Map) choices.get(0).get("message");

            return message.get("content").toString();

        } catch (Exception e) {
            e.printStackTrace();
            return "AI Mentor is temporarily unavailable. Please try again.";
        }
    }
}
