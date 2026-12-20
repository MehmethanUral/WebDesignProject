package com.ecommerce.store.dto;

import com.ecommerce.store.entity.Book;

import java.math.BigDecimal;

/** Frontend'e gönderilen kitap bilgisi. Entity doğrudan dışarı verilmez. */
public record BookResponse(
        Long id,
        String title,
        String author,
        String genre,
        String description,
        BigDecimal price,
        Integer stock,
        String imageUrl
) {
    public static BookResponse from(Book b) {
        return new BookResponse(b.getId(), b.getTitle(), b.getAuthor(), b.getGenre(),
                b.getDescription(), b.getPrice(), b.getStock(), b.getImageUrl());
    }
}
