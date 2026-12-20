package com.ecommerce.store.dto;

import com.ecommerce.store.entity.OrderItem;

import java.math.BigDecimal;

public record OrderItemResponse(
        Long bookId,
        String title,
        String author,
        Integer quantity,
        BigDecimal unitPrice,
        BigDecimal subtotal
) {
    public static OrderItemResponse from(OrderItem i) {
        return new OrderItemResponse(
                i.getBook().getId(), i.getBook().getTitle(), i.getBook().getAuthor(),
                i.getQuantity(), i.getUnitPrice(),
                i.getUnitPrice().multiply(BigDecimal.valueOf(i.getQuantity())));
    }
}
