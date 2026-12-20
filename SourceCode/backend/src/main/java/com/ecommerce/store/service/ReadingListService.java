package com.ecommerce.store.service;

import com.ecommerce.store.dto.ReadingListItemResponse;
import com.ecommerce.store.entity.Book;
import com.ecommerce.store.entity.ReadingListItem;
import com.ecommerce.store.entity.ReadingStatus;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.exception.ResourceNotFoundException;
import com.ecommerce.store.repository.BookRepository;
import com.ecommerce.store.repository.ReadingListRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/** Okuma listesi: Okuyacağım / Okuyorum / Okudum. */
@Service
@RequiredArgsConstructor
public class ReadingListService {

    private final ReadingListRepository readingListRepository;
    private final BookRepository bookRepository;

    @Transactional(readOnly = true)
    public List<ReadingListItemResponse> getMyList(User user) {
        return readingListRepository.findByUserOrderByUpdatedAtDesc(user).stream()
                .map(ReadingListItemResponse::from)
                .toList();
    }

    /** Kitap listede yoksa ekler, varsa sadece durumunu günceller. */
    @Transactional
    public ReadingListItemResponse setStatus(User user, Long bookId, ReadingStatus status) {
        ReadingListItem item = readingListRepository.findByUserAndBookId(user, bookId)
                .orElseGet(() -> {
                    Book book = bookRepository.findById(bookId)
                            .orElseThrow(() -> new ResourceNotFoundException("Kitap bulunamadı: " + bookId));
                    ReadingListItem created = new ReadingListItem();
                    created.setUser(user);
                    created.setBook(book);
                    return created;
                });
        item.setStatus(status);
        item.setUpdatedAt(LocalDateTime.now());
        return ReadingListItemResponse.from(readingListRepository.save(item));
    }

    @Transactional
    public void remove(User user, Long bookId) {
        ReadingListItem item = readingListRepository.findByUserAndBookId(user, bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Bu kitap okuma listende yok"));
        readingListRepository.delete(item);
    }
}
