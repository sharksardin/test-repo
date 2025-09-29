package com.example.gptdemo.dto;

import lombok.Builder;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
@Builder
public class ChatRequest {
    private String message;
    private MultipartFile image;
}