package com.ecommerce.store.entity;

/** Sipariş durumu. Ödeme simüle edildiği için sipariş verildiği an tamamlanmış sayılır. */
public enum OrderStatus {
    COMPLETED,
    CANCELLED
}
