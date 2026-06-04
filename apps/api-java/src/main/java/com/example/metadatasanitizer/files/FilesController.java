package com.example.metadatasanitizer.files;

import com.example.metadatasanitizer.files.dto.AnalyzeFileResponseDto;
import com.example.metadatasanitizer.files.dto.SanitizeFileResponseDto;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
public class FilesController {

    private final FilesService filesService;

    public FilesController(FilesService filesService) {
        this.filesService = filesService;
    }

    @PostMapping("/files/analyze")
    public AnalyzeFileResponseDto analyze(@RequestParam("file") MultipartFile file) {
        return filesService.analyze(file);
    }

    @PostMapping("/files/sanitize")
    public SanitizeFileResponseDto sanitize(@RequestParam("file") MultipartFile file) {
        return filesService.sanitize(file);
    }
}
