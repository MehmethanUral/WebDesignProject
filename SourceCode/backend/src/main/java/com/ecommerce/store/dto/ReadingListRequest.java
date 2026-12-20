package com.ecommerce.store.dto;

import com.ecommerce.store.entity.ReadingStatus;
import jakarta.validation.constraints.NotNull;

/** Okuma listesine ekleme / durum değiştirme isteği. */
public record ReadingListRequest(
        @NotNull(message = "Durum seçilmeli") ReadingStatus status
) {
}
