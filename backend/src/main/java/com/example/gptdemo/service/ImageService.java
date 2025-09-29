package com.example.gptdemo.service;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
@Slf4j
public class ImageService {

    @Value("${app.upload.path}")
    private String uploadPath;

    @Value("${app.upload.type}")
    private String uploadType;

    public String saveImage(MultipartFile file) throws IOException {
        if ("local".equals(uploadType)) {
            return saveImageLocally(file);
        } else {
            return saveImageToS3(file);
        }
    }

    private String saveImageLocally(MultipartFile file) throws IOException {
        // 업로드 디렉토리 생성
        Path uploadDir = Paths.get(uploadPath);
        if (!Files.exists(uploadDir)) {
            Files.createDirectories(uploadDir);
        }

        // 파일명 생성
        String filename = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path filePath = uploadDir.resolve(filename);

        // 파일 저장
        Files.copy(file.getInputStream(), filePath);

        log.info("이미지 저장 완료: {}", filePath.toString());
        return filePath.toString();
    }

    private String saveImageToS3(MultipartFile file) {
        // S3 업로드 로직 (간단 버전)
        // 실제 구현 시 AWS SDK 사용
        log.info("S3 업로드 기능은 추후 구현 예정");
        return "s3://bucket/" + UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
    }
}
