package com.example.metadatasanitizer.files;

import com.example.metadatasanitizer.files.dto.AnalyzeFileResponseDto;
import com.example.metadatasanitizer.files.dto.MetadataItemDto;
import com.example.metadatasanitizer.files.dto.SanitizeFileResponseDto;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class FilesService {

    public AnalyzeFileResponseDto analyze(MultipartFile file) {
        return new AnalyzeFileResponseDto(
                filename(file),
                "java",
                List.of(
                        new MetadataItemDto("Author", "Mock Author", true),
                        new MetadataItemDto("File Inode Change Date/Time", "Filesystem managed", false)
                )
        );
    }

    public SanitizeFileResponseDto sanitize(MultipartFile file) {
        return new SanitizeFileResponseDto(
                filename(file),
                "java",
                true,
                List.of("Author", "Producer", "CreationDate"),
                List.of("File Inode Change Date/Time")
        );
    }

    private String filename(MultipartFile file) {
        String originalFilename = file.getOriginalFilename();

        return originalFilename == null || originalFilename.isBlank() ? "example.pdf" : originalFilename;
    }
}
