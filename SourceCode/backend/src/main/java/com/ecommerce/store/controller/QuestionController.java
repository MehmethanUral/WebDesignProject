package com.ecommerce.store.controller;

import com.ecommerce.store.dto.QuestionRequest;
import com.ecommerce.store.dto.QuestionResponse;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.service.QuestionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Kitap detay sayfasındaki soru-cevap bölümü. Okumak herkese açık, sormak için giriş gerekir. */
@RestController
@RequestMapping("/api/books/{bookId}/questions")
@RequiredArgsConstructor
public class QuestionController {

    private final QuestionService questionService;

    @GetMapping
    public List<QuestionResponse> list(@PathVariable Long bookId) {
        return questionService.getForBook(bookId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public QuestionResponse ask(@AuthenticationPrincipal User user, @PathVariable Long bookId,
                                @Valid @RequestBody QuestionRequest request) {
        return questionService.ask(user, bookId, request);
    }
}
