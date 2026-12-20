package com.ecommerce.store.controller;

import com.ecommerce.store.dto.BookRequest;
import com.ecommerce.store.dto.BookResponse;
import com.ecommerce.store.dto.StockUpdateRequest;
import com.ecommerce.store.service.BookService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Kitap uç noktaları.
 * GET istekleri herkese açık; ekleme/güncelleme/silme sadece ADMIN (SecurityConfig).
 */
@RestController
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    @GetMapping
    public List<BookResponse> getAll(@RequestParam(required = false) String search,
                                     @RequestParam(required = false) String genre) {
        return bookService.getAll(search, genre);
    }

    @GetMapping("/genres")
    public List<String> getGenres() {
        return bookService.getGenres();
    }

    @GetMapping("/{id}")
    public BookResponse getById(@PathVariable Long id) {
        return bookService.getById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookResponse create(@Valid @RequestBody BookRequest req) {
        return bookService.create(req);
    }

    @PutMapping("/{id}")
    public BookResponse update(@PathVariable Long id, @Valid @RequestBody BookRequest req) {
        return bookService.update(id, req);
    }

    @PatchMapping("/{id}/stock")
    public BookResponse updateStock(@PathVariable Long id, @Valid @RequestBody StockUpdateRequest req) {
        return bookService.updateStock(id, req.stock());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        bookService.delete(id);
    }
}
