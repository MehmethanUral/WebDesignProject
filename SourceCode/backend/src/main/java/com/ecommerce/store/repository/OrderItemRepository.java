package com.ecommerce.store.repository;

import com.ecommerce.store.entity.OrderItem;
import com.ecommerce.store.entity.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    /** Kullanıcının satın aldığı tüm kitap satırları (öneri sistemi için). */
    @EntityGraph(attributePaths = {"book"})
    List<OrderItem> findByOrderUser(User user);

    /** Her kitaptan toplam kaç adet satıldı: [kitapId, adet]. "Çok satanlar" için. */
    @Query("SELECT oi.book.id, SUM(oi.quantity) FROM OrderItem oi GROUP BY oi.book.id")
    List<Object[]> countSalesByBook();
}
