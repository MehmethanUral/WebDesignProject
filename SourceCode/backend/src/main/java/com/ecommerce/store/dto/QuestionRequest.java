package com.ecommerce.store.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record QuestionRequest(
        @NotBlank(message = "Soru boş olamaz")
        @Size(min = 5, max = 1000, message = "Soru 5-1000 karakter olmalı") String text
) {
}
