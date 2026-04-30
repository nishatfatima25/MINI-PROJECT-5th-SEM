package com.carriercompass.carriercompassartifact.controller;

import com.carriercompass.carriercompassartifact.dto.ChatRequest;
import com.carriercompass.carriercompassartifact.dto.ChatResponse;
import com.carriercompass.carriercompassartifact.service.GroqChatService;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final GroqChatService chatService;

    public ChatController(GroqChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ChatResponse chat(@RequestBody ChatRequest request) {
        String reply = chatService.getReply(request.getMessage());
        return new ChatResponse(reply);
    }
}
