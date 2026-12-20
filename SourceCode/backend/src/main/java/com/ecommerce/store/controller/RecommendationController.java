package com.ecommerce.store.controller;

import com.ecommerce.store.dto.BookResponse;
import com.ecommerce.store.dto.RecommendationResponse;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

/** Öneri uç noktaları. */
@RestController
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    /** Giriş yapan kullanıcıya özel öneriler (satın alma geçmişi + okuma listesi). */
    @GetMapping("/api/recommendations")
    public List<RecommendationResponse> forMe(@AuthenticationPrincipal User user) {
        return recommendationService.recommendFor(user);
    }

    /** Bir kitaba benzer kitaplar (herkese açık, GET /api/books/** kuralı). */
    @GetMapping("/api/books/{id}/similar")
    public List<BookResponse> similar(@PathVariable Long id) {
        return recommendationService.similarTo(id);
    }
}
