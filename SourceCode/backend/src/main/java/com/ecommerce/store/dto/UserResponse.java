package com.ecommerce.store.dto;

import com.ecommerce.store.entity.User;

/** Giriş yapan kullanıcının bilgileri (frontend rolü buradan öğrenir). */
public record UserResponse(Long id, String email, String displayName, String role) {

    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getEmail(), u.getDisplayName(), u.getRole().name());
    }
}
