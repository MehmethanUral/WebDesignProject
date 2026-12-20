package com.ecommerce.store.dto;

import jakarta.validation.constraints.*;

import java.math.BigDecimal;

/** Admin yeni kitap eklerken veya güncellerken gönderilen veri. */
public record BookRequest(
        @NotBlank(message = "Kitap adı boş olamaz") String title,
        @NotBlank(message = "Yazar boş olamaz") String author,
        @NotBlank(message = "Tür boş olamaz") String genre,
        @Size(max = 2000) String description,
        @NotNull @DecimalMin(value = "0.0", message = "Fiyat negatif olamaz") BigDecimal price,
        @NotNull @Min(value = 0, message = "Stok negatif olamaz") Integer stock,
        String imageUrl
) {
}
