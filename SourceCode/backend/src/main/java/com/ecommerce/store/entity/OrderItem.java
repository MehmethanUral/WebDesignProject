package com.ecommerce.store.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;

/** Siparişin bir satırı: hangi kitaptan kaç adet, o anki fiyatla alındı. */
@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "order_id")
    private Order order;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "book_id")
    private Book book;

    @Column(nullable = false)
    private Integer quantity;

    /** Satın alma anındaki fiyat. Kitabın fiyatı sonradan değişse bile geçmiş doğru kalır. */
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal unitPrice;
}
