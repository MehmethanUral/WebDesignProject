package com.ecommerce.store.controller;

import com.ecommerce.store.dto.OrderRequest;
import com.ecommerce.store.dto.OrderResponse;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Sipariş uç noktaları. Giriş yapmış olmak gerekir (SecurityConfig). */
@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public OrderResponse placeOrder(@AuthenticationPrincipal User user, @Valid @RequestBody OrderRequest request) {
        return orderService.placeOrder(user, request);
    }

    @GetMapping("/my")
    public List<OrderResponse> myOrders(@AuthenticationPrincipal User user) {
        return orderService.getMyOrders(user);
    }
}
