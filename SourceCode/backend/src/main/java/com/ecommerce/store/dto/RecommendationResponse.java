package com.ecommerce.store.dto;

/** Önerilen kitap ve neden önerildiği ("Roman türünü sevdiğin için" gibi). */
public record RecommendationResponse(
        BookResponse book,
        String reason
) {
}
