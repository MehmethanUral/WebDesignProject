package com.ecommerce.store.dto;

import com.ecommerce.store.entity.Order;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

/** Satın alma geçmişi sayfasında gösterilen sipariş bilgisi (tarih dahil). */
public record OrderResponse(
        Long id,
        LocalDateTime createdAt,
        String status,
        BigDecimal totalPrice,
        int itemCount,
        List<OrderItemResponse> items
) {
    public static OrderResponse from(Order o) {
        List<OrderItemResponse> items = o.getItems().stream().map(OrderItemResponse::from).toList();
        int count = o.getItems().stream().mapToInt(i -> i.getQuantity()).sum();
        return new OrderResponse(o.getId(), o.getCreatedAt(), o.getStatus().name(), o.getTotalPrice(), count, items);
    }
}
