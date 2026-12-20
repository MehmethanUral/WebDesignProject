package com.ecommerce.store.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

/** Admin panelindeki "stok güncelle" sekmesi için. */
public record StockUpdateRequest(@NotNull @Min(0) Integer stock) {
}
