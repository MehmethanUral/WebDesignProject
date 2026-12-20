package com.ecommerce.store.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record AnswerRequest(
        @NotBlank(message = "Cevap boş olamaz")
        @Size(max = 2000, message = "Cevap en fazla 2000 karakter olabilir") String answer
) {
}
