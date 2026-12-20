package com.ecommerce.store.repository;

import com.ecommerce.store.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

/** Kitap tablosuna erişim. Temel CRUD metotları JpaRepository'den gelir. */
public interface BookRepository extends JpaRepository<Book, Long> {

    /** Arama kutusu için: başlıkta veya yazarda geçen kitaplar. */
    List<Book> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCase(String title, String author);

    List<Book> findByGenreIgnoreCase(String genre);

    @Query("SELECT DISTINCT b.genre FROM Book b ORDER BY b.genre")
    List<String> findDistinctGenres();
}
