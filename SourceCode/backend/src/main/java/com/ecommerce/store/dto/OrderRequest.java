package com.ecommerce.store.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

/** Sepetten gönderilen sipariş: kitap id'leri ve adetleri. Fiyatı backend hesaplar. */
public record OrderRequest(
        @NotEmpty(message = "Sepet boş") List<@Valid OrderItemRequest> items
) {
}
