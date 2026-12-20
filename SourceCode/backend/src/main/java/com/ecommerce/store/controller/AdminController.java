package com.ecommerce.store.controller;

import com.ecommerce.store.dto.AnswerRequest;
import com.ecommerce.store.dto.QuestionResponse;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.service.QuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * Admin paneline özel uç noktalar (/api/admin/** sadece ADMIN, bkz. SecurityConfig).
 * Kitap ekleme ve stok güncelleme BookController'daki ADMIN uç noktalarıyla yapılır.
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final QuestionService questionService;

    /** status=pending: sadece cevap bekleyenler, status=all: hepsi. */
    @GetMapping("/questions")
    public List<QuestionResponse> questions(@RequestParam(defaultValue = "pending") String status) {
        return questionService.getAll("pending".equalsIgnoreCase(status));
    }

    @GetMapping("/questions/pending-count")
    public Map<String, Long> pendingCount() {
        return Map.of("count", questionService.countPending());
    }

    @PutMapping("/questions/{id}/answer")
    public QuestionResponse answer(@AuthenticationPrincipal User admin, @PathVariable Long id,
                                   @Valid @RequestBody AnswerRequest request) {
        return questionService.answer(admin, id, request);
    }
}
