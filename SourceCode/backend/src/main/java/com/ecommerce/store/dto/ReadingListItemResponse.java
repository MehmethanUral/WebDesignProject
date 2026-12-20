package com.ecommerce.store.dto;

import com.ecommerce.store.entity.ReadingListItem;
import com.ecommerce.store.entity.ReadingStatus;

import java.time.LocalDateTime;

/** Okuma listesindeki bir kitap. */
public record ReadingListItemResponse(
        Long id,
        BookResponse book,
        ReadingStatus status,
        LocalDateTime addedAt,
        LocalDateTime updatedAt
) {
    public static ReadingListItemResponse from(ReadingListItem item) {
        return new ReadingListItemResponse(item.getId(), BookResponse.from(item.getBook()),
                item.getStatus(), item.getAddedAt(), item.getUpdatedAt());
    }
}
