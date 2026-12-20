package com.ecommerce.store.repository;

import com.ecommerce.store.entity.Order;
import com.ecommerce.store.entity.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    /** Kullanıcının siparişleri, en yeni en üstte. Kalemler ve kitaplar tek sorguda gelir. */
    @EntityGraph(attributePaths = {"items", "items.book"})
    List<Order> findByUserOrderByCreatedAtDesc(User user);
}
