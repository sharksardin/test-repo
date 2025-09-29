// src/main/java/com/example/gptdemo/service/ChatService.java
package com.example.gptdemo.service;

import com.example.gptdemo.dto.ChatRequest;
import com.example.gptdemo.dto.ChatResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@Service
@RequiredArgsConstructor
@Slf4j
public class ChatService {

    private final ImageService imageService;

    @Value("${app.ai.base-url}")
    private String aiBaseUrl;

    public ChatResponse processChat(ChatRequest request) {
        try {
            log.info("채팅 분석 요청 - 메시지: {}, 이미지 있음: {}",
                    request.getMessage().length() > 50 ?
                            request.getMessage().substring(0, 50) + "..." : request.getMessage(),
                    request.getImage() != null);

            if (request.getImage() != null) {
                return processWithImage(request);
            } else {
                return processTextOnly(request);
            }
        } catch (Exception e) {
            log.error("AI 모듈 호출 실패", e);
            return ChatResponse.builder()
                    .success(false)
                    .error("AI 분석 중 오류가 발생했습니다: " + e.getMessage())
                    .build();
        }
    }

    private ChatResponse processTextOnly(ChatRequest request) {
        try {
            String url = aiBaseUrl + "/analyze/text";

            // RestTemplate 사용 (더 안정적)
            RestTemplate restTemplate = new RestTemplate();

            // 요청 헤더 설정
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // 요청 바디 생성 - FastAPI TextRequest 모델과 일치
            Map<String, String> requestBody = Map.of("message", request.getMessage());

            HttpEntity<Map<String, String>> httpEntity = new HttpEntity<>(requestBody, headers);

            log.debug("FastAPI 텍스트 분석 호출: {}", url);
            log.debug("요청 바디: {}", requestBody);
            log.debug("요청 헤더: {}", headers);

            ResponseEntity<Map> response = restTemplate.exchange(
                    url,
                    HttpMethod.POST,
                    httpEntity,
                    Map.class
            );

            Map<String, Object> responseBody = response.getBody();
            log.debug("FastAPI 응답: {}", responseBody);

            if (responseBody != null && Boolean.TRUE.equals(responseBody.get("success"))) {
                log.info("텍스트 분석 성공");
                return ChatResponse.builder()
                        .response((String) responseBody.get("response"))
                        .success(true)
                        .build();
            } else {
                String error = responseBody != null ? (String) responseBody.get("error") : "알 수 없는 오류";
                log.error("FastAPI 응답 오류: {}", error);
                return ChatResponse.builder()
                        .success(false)
                        .error("AI 분석 실패: " + error)
                        .build();
            }
        } catch (Exception e) {
            log.error("텍스트 분석 중 오류 발생", e);
            return ChatResponse.builder()
                    .success(false)
                    .error("텍스트 분석 중 오류가 발생했습니다: " + e.getMessage())
                    .build();
        }
    }

    private ChatResponse processWithImage(ChatRequest request) {
        try {
            String url = aiBaseUrl + "/analyze/image";

            // 이미지 저장 (선택사항)
            String imagePath = imageService.saveImage(request.getImage());
            log.debug("이미지 저장 완료: {}", imagePath);

            // RestTemplate 사용
            RestTemplate restTemplate = new RestTemplate();

            // Multipart 요청 구성
            MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
            body.add("message", request.getMessage());
            body.add("image", new ByteArrayResource(request.getImage().getBytes()) {
                @Override
                public String getFilename() {
                    return request.getImage().getOriginalFilename();
                }
            });

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.MULTIPART_FORM_DATA);

            HttpEntity<MultiValueMap<String, Object>> httpEntity = new HttpEntity<>(body, headers);

            log.debug("FastAPI 이미지 분석 호출: {}", url);
            log.debug("요청 바디 키: {}", body.keySet());

            ResponseEntity<Map> response = restTemplate.exchange(
                    url,
                    HttpMethod.POST,
                    httpEntity,
                    Map.class
            );

            Map<String, Object> responseBody = response.getBody();
            log.debug("FastAPI 응답: {}", responseBody);

            if (responseBody != null && Boolean.TRUE.equals(responseBody.get("success"))) {
                log.info("이미지 분석 성공");
                return ChatResponse.builder()
                        .response((String) responseBody.get("response"))
                        .success(true)
                        .build();
            } else {
                String error = responseBody != null ? (String) responseBody.get("error") : "알 수 없는 오류";
                log.error("FastAPI 응답 오류: {}", error);
                return ChatResponse.builder()
                        .success(false)
                        .error("AI 분석 실패: " + error)
                        .build();
            }
        } catch (Exception e) {
            log.error("이미지 분석 중 오류 발생", e);
            return ChatResponse.builder()
                    .success(false)
                    .error("이미지 분석 중 오류가 발생했습니다: " + e.getMessage())
                    .build();
        }
    }
}