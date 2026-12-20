package com.ecommerce.store.service;

import com.ecommerce.store.dto.BookRequest;
import com.ecommerce.store.dto.BookResponse;
import com.ecommerce.store.entity.Book;
import com.ecommerce.store.exception.ResourceNotFoundException;
import com.ecommerce.store.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/** Kitaplarla ilgili iş mantığı. Controller sadece bu sınıfı çağırır. */
@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;

    /** Tüm kitaplar; isteğe bağlı olarak başlık/yazar araması ve tür filtresi uygulanır. */
    public List<BookResponse> getAll(String search, String genre) {
        List<Book> books = (search == null || search.isBlank())
                ? bookRepository.findAll(Sort.by("title"))
                : bookRepository.findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(search, search);
        return books.stream()
                .filter(b -> genre == null || genre.isBlank() || b.getGenre().equalsIgnoreCase(genre))
                .map(BookResponse::from)
                .toList();
    }

    /** Filtre çipleri için mevcut türlerin listesi. */
    public List<String> getGenres() {
        return bookRepository.findDistinctGenres();
    }

    public BookResponse getById(Long id) {
        return BookResponse.from(findBook(id));
    }

    @Transactional
    public BookResponse create(BookRequest req) {
        Book book = new Book();
        apply(book, req);
        return BookResponse.from(bookRepository.save(book));
    }

    @Transactional
    public BookResponse update(Long id, BookRequest req) {
        Book book = findBook(id);
        apply(book, req);
        return BookResponse.from(bookRepository.save(book));
    }

    @Transactional
    public BookResponse updateStock(Long id, int stock) {
        Book book = findBook(id);
        book.setStock(stock);
        return BookResponse.from(bookRepository.save(book));
    }

    @Transactional
    public void delete(Long id) {
        bookRepository.delete(findBook(id));
    }

    private Book findBook(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Kitap bulunamadı: " + id));
    }

    private void apply(Book book, BookRequest req) {
        book.setTitle(req.title());
        book.setAuthor(req.author());
        book.setGenre(req.genre());
        book.setDescription(req.description());
        book.setPrice(req.price());
        book.setStock(req.stock());
        book.setImageUrl(req.imageUrl());
    }
}
