package com.ecommerce.store.controller;

import com.ecommerce.store.dto.ReadingListItemResponse;
import com.ecommerce.store.dto.ReadingListRequest;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.service.ReadingListService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/** Okuma listesi uç noktaları. Giriş yapmış olmak gerekir (SecurityConfig). */
@RestController
@RequestMapping("/api/reading-list")
@RequiredArgsConstructor
public class ReadingListController {

    private final ReadingListService readingListService;

    @GetMapping
    public List<ReadingListItemResponse> myList(@AuthenticationPrincipal User user) {
        return readingListService.getMyList(user);
    }

    /** Kitabı listeye ekler ya da durumunu değiştirir. */
    @PutMapping("/{bookId}")
    public ReadingListItemResponse setStatus(@AuthenticationPrincipal User user, @PathVariable Long bookId,
                                             @Valid @RequestBody ReadingListRequest request) {
        return readingListService.setStatus(user, bookId, request.status());
    }

    @DeleteMapping("/{bookId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remove(@AuthenticationPrincipal User user, @PathVariable Long bookId) {
        readingListService.remove(user, bookId);
    }
}
