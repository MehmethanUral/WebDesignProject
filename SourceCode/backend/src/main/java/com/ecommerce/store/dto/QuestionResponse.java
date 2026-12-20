package com.ecommerce.store.dto;

import com.ecommerce.store.entity.Question;
import com.ecommerce.store.entity.User;

import java.time.LocalDateTime;

/** Soru ve cevabı. Soranın e-postası gizlenir, sadece adı (veya e-postanın ilk kısmı) gösterilir. */
public record QuestionResponse(
        Long id,
        Long bookId,
        String bookTitle,
        String askerName,
        String text,
        String answer,
        LocalDateTime createdAt,
        LocalDateTime answeredAt
) {
    public static QuestionResponse from(Question q) {
        return new QuestionResponse(q.getId(), q.getBook().getId(), q.getBook().getTitle(),
                displayName(q.getUser()), q.getText(), q.getAnswer(), q.getCreatedAt(), q.getAnsweredAt());
    }

    private static String displayName(User u) {
        if (u.getDisplayName() != null && !u.getDisplayName().isBlank()) {
            return u.getDisplayName();
        }
        String email = u.getEmail();
        return email.contains("@") ? email.substring(0, email.indexOf('@')) : email;
    }
}
