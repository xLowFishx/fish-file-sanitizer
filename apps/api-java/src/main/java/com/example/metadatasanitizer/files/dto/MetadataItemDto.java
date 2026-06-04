package com.example.metadatasanitizer.files.dto;

public record MetadataItemDto(
        String key,
        String value,
        boolean removable
) {
}
