package com.ecommerce.store.service;

import com.ecommerce.store.dto.AnswerRequest;
import com.ecommerce.store.dto.QuestionRequest;
import com.ecommerce.store.dto.QuestionResponse;
import com.ecommerce.store.entity.Book;
import com.ecommerce.store.entity.Question;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.exception.ResourceNotFoundException;
import com.ecommerce.store.repository.BookRepository;
import com.ecommerce.store.repository.QuestionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

/** Ürün soru-cevap: kullanıcılar sorar, admin cevaplar. */
@Service
@RequiredArgsConstructor
public class QuestionService {

    private final QuestionRepository questionRepository;
    private final BookRepository bookRepository;

    @Transactional
    public QuestionResponse ask(User user, Long bookId, QuestionRequest request) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Kitap bulunamadı: " + bookId));
        Question q = new Question();
        q.setBook(book);
        q.setUser(user);
        q.setText(request.text().trim());
        return QuestionResponse.from(questionRepository.save(q));
    }

    @Transactional(readOnly = true)
    public List<QuestionResponse> getForBook(Long bookId) {
        return questionRepository.findByBookIdOrderByCreatedAtDesc(bookId).stream()
                .map(QuestionResponse::from).toList();
    }

    /** Admin paneli: onlyPending=true ise sadece cevap bekleyenler. */
    @Transactional(readOnly = true)
    public List<QuestionResponse> getAll(boolean onlyPending) {
        List<Question> list = onlyPending
                ? questionRepository.findByAnswerIsNullOrderByCreatedAtAsc()
                : questionRepository.findAllByOrderByCreatedAtDesc();
        return list.stream().map(QuestionResponse::from).toList();
    }

    public long countPending() {
        return questionRepository.countByAnswerIsNull();
    }

    /** Admin cevabı yazar (veya önceki cevabını düzenler). */
    @Transactional
    public QuestionResponse answer(User admin, Long questionId, AnswerRequest request) {
        Question q = questionRepository.findById(questionId)
                .orElseThrow(() -> new ResourceNotFoundException("Soru bulunamadı: " + questionId));
        q.setAnswer(request.answer().trim());
        q.setAnsweredBy(admin);
        q.setAnsweredAt(LocalDateTime.now());
        return QuestionResponse.from(q);
    }
}
