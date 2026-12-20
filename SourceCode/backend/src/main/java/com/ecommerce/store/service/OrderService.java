package com.ecommerce.store.service;

import com.ecommerce.store.dto.OrderItemRequest;
import com.ecommerce.store.dto.OrderRequest;
import com.ecommerce.store.dto.OrderResponse;
import com.ecommerce.store.entity.Book;
import com.ecommerce.store.entity.Order;
import com.ecommerce.store.entity.OrderItem;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.exception.BadRequestException;
import com.ecommerce.store.exception.ResourceNotFoundException;
import com.ecommerce.store.repository.BookRepository;
import com.ecommerce.store.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

/** Sipariş verme ve satın alma geçmişi. */
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final BookRepository bookRepository;

    /**
     * Sepetteki kitaplarla sipariş oluşturur.
     * Fiyatlar veritabanından alınır (frontend'e güvenilmez), stok kontrol edilip düşülür.
     * @Transactional: bir kitapta stok yetmezse hiçbir değişiklik kaydedilmez.
     */
    @Transactional
    public OrderResponse placeOrder(User user, OrderRequest request) {
        Order order = new Order();
        order.setUser(user);
        BigDecimal total = BigDecimal.ZERO;

        for (OrderItemRequest itemReq : request.items()) {
            Book book = bookRepository.findById(itemReq.bookId())
                    .orElseThrow(() -> new ResourceNotFoundException("Kitap bulunamadı: " + itemReq.bookId()));
            if (book.getStock() < itemReq.quantity()) {
                throw new BadRequestException("\"" + book.getTitle() + "\" için yeterli stok yok (kalan: "
                        + book.getStock() + ")");
            }
            book.setStock(book.getStock() - itemReq.quantity());

            OrderItem item = new OrderItem();
            item.setBook(book);
            item.setQuantity(itemReq.quantity());
            item.setUnitPrice(book.getPrice());
            order.addItem(item);

            total = total.add(book.getPrice().multiply(BigDecimal.valueOf(itemReq.quantity())));
        }

        order.setTotalPrice(total);
        return OrderResponse.from(orderRepository.save(order));
    }

    /** Giriş yapan kullanıcının geçmiş siparişleri (en yeni önce). */
    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(User user) {
        return orderRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(OrderResponse::from)
                .toList();
    }
}
