package com.ecommerce.store.repository;

import com.ecommerce.store.entity.Question;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuestionRepository extends JpaRepository<Question, Long> {

    /** Bir kitabın soruları, en yeni önce (kitap detay sayfası). */
    @EntityGraph(attributePaths = {"book", "user"})
    List<Question> findByBookIdOrderByCreatedAtDesc(Long bookId);

    /** Cevap bekleyen sorular, en eski önce (admin paneli). */
    @EntityGraph(attributePaths = {"book", "user"})
    List<Question> findByAnswerIsNullOrderByCreatedAtAsc();

    /** Tüm sorular, en yeni önce (admin paneli). */
    @EntityGraph(attributePaths = {"book", "user"})
    List<Question> findAllByOrderByCreatedAtDesc();

    long countByAnswerIsNull();
}
