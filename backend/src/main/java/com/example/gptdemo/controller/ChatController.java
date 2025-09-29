package com.example.gptdemo.controller;

import com.example.gptdemo.dto.ChatRequest;
import com.example.gptdemo.dto.ChatResponse;
import com.example.gptdemo.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @PostMapping("/analyze")
    public ResponseEntity<ChatResponse> analyze(
            @RequestParam("message") String message,
            @RequestParam(value = "image", required = false) MultipartFile image) {

        ChatRequest request = ChatRequest.builder()
                .message(message)
                .image(image)
                .build();

        ChatResponse response = chatService.processChat(request);
        return ResponseEntity.ok(response);
    }
}