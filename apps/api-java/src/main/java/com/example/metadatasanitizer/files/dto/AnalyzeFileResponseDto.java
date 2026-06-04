package com.example.metadatasanitizer.files.dto;

import java.util.List;

public record AnalyzeFileResponseDto(
        String filename,
        String backend,
        List<MetadataItemDto> metadata
) {
}
