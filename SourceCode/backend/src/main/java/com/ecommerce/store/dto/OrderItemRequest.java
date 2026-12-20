package com.ecommerce.store.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record OrderItemRequest(
        @NotNull(message = "Kitap seçilmeli") Long bookId,
        @NotNull @Min(value = 1, message = "Adet en az 1 olmalı") Integer quantity
) {
}
