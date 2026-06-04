package com.example.metadatasanitizer.files.dto;

import java.util.List;

public record SanitizeFileResponseDto(
        String filename,
        String backend,
        boolean sanitized,
        List<String> removed,
        List<String> notRemoved
) {
}
