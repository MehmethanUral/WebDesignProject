package com.ecommerce.store.service;

import com.ecommerce.store.dto.BookResponse;
import com.ecommerce.store.dto.RecommendationResponse;
import com.ecommerce.store.entity.Book;
import com.ecommerce.store.entity.OrderItem;
import com.ecommerce.store.entity.ReadingListItem;
import com.ecommerce.store.entity.User;
import com.ecommerce.store.exception.ResourceNotFoundException;
import com.ecommerce.store.repository.BookRepository;
import com.ecommerce.store.repository.OrderItemRepository;
import com.ecommerce.store.repository.ReadingListRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

/**
 * Basit, açıklanabilir öneri sistemi (yapay zeka yok, puanlama var):
 * 1. Kullanıcının satın aldığı ve okuma listesine eklediği kitaplardan hangi türleri ve
 *    yazarları sevdiği çıkarılır. Satın alma 2 puan, okuma listesi 1 puan değerindedir.
 * 2. Kullanıcının henüz almadığı / listesinde olmayan, stokta olan her kitaba
 *    "tür puanı + yazar puanı" verilir.
 * 3. En yüksek puanlı kitaplar, neden önerildikleriyle birlikte döner.
 * Hiç geçmişi olmayan kullanıcıya en çok satan kitaplar önerilir.
 */
@Service
@RequiredArgsConstructor
public class RecommendationService {

    private static final int LIMIT = 4;
    private static final int PURCHASE_WEIGHT = 2;
    private static final int READING_LIST_WEIGHT = 1;

    private final BookRepository bookRepository;
    private final OrderItemRepository orderItemRepository;
    private final ReadingListRepository readingListRepository;

    @Transactional(readOnly = true)
    public List<RecommendationResponse> recommendFor(User user) {
        Map<String, Integer> genreScore = new HashMap<>();
        Map<String, Integer> authorScore = new HashMap<>();
        Set<Long> knownBookIds = new HashSet<>();

        for (OrderItem item : orderItemRepository.findByOrderUser(user)) {
            addTaste(item.getBook(), PURCHASE_WEIGHT, genreScore, authorScore, knownBookIds);
        }
        for (ReadingListItem item : readingListRepository.findByUserOrderByUpdatedAtDesc(user)) {
            addTaste(item.getBook(), READING_LIST_WEIGHT, genreScore, authorScore, knownBookIds);
        }

        Map<Long, Long> sales = salesByBook();
        if (genreScore.isEmpty()) {
            return bestSellers(knownBookIds, sales);
        }

        record Scored(Book book, int score, String reason) { }
        List<Scored> scored = new ArrayList<>();
        for (Book book : bookRepository.findAll()) {
            if (knownBookIds.contains(book.getId()) || book.getStock() <= 0) {
                continue;
            }
            int byAuthor = authorScore.getOrDefault(book.getAuthor(), 0);
            int byGenre = genreScore.getOrDefault(book.getGenre(), 0);
            int score = byGenre + byAuthor * 2; // aynı yazar daha güçlü bir işaret
            if (score == 0) {
                continue;
            }
            String reason = byAuthor > 0
                    ? book.getAuthor() + " kitaplarıyla ilgilendiğin için"
                    : book.getGenre() + " türünü sevdiğin için";
            scored.add(new Scored(book, score, reason));
        }
        scored.sort(Comparator.comparingInt(Scored::score).reversed()
                .thenComparing(s -> -sales.getOrDefault(s.book().getId(), 0L)));

        List<RecommendationResponse> result = new ArrayList<>(scored.stream()
                .limit(LIMIT)
                .map(s -> new RecommendationResponse(BookResponse.from(s.book()), s.reason()))
                .toList());

        // Yeterli öneri çıkmadıysa çok satanlarla tamamla.
        if (result.size() < LIMIT) {
            Set<Long> used = new HashSet<>(knownBookIds);
            result.forEach(r -> used.add(r.book().id()));
            bestSellers(used, sales).stream().limit(LIMIT - result.size()).forEach(result::add);
        }
        return result;
    }

    /** Kitap detay sayfası için: aynı yazarın veya aynı türün diğer kitapları. Herkese açık. */
    @Transactional(readOnly = true)
    public List<BookResponse> similarTo(Long bookId) {
        Book target = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Kitap bulunamadı: " + bookId));
        return bookRepository.findAll().stream()
                .filter(b -> !b.getId().equals(bookId))
                .filter(b -> b.getAuthor().equals(target.getAuthor()) || b.getGenre().equals(target.getGenre()))
                .sorted(Comparator.comparing((Book b) -> !b.getAuthor().equals(target.getAuthor()))
                        .thenComparing(Book::getTitle))
                .limit(LIMIT)
                .map(BookResponse::from)
                .toList();
    }

    private void addTaste(Book book, int weight, Map<String, Integer> genreScore,
                          Map<String, Integer> authorScore, Set<Long> knownBookIds) {
        genreScore.merge(book.getGenre(), weight, Integer::sum);
        authorScore.merge(book.getAuthor(), weight, Integer::sum);
        knownBookIds.add(book.getId());
    }

    private Map<Long, Long> salesByBook() {
        Map<Long, Long> sales = new HashMap<>();
        for (Object[] row : orderItemRepository.countSalesByBook()) {
            sales.put((Long) row[0], ((Number) row[1]).longValue());
        }
        return sales;
    }

    private List<RecommendationResponse> bestSellers(Set<Long> exclude, Map<Long, Long> sales) {
        return bookRepository.findAll().stream()
                .filter(b -> !exclude.contains(b.getId()) && b.getStock() > 0)
                .sorted(Comparator.comparingLong((Book b) -> sales.getOrDefault(b.getId(), 0L)).reversed()
                        .thenComparing(Book::getTitle))
                .limit(LIMIT)
                .map(b -> new RecommendationResponse(BookResponse.from(b),
                        sales.getOrDefault(b.getId(), 0L) > 0 ? "Çok satanlardan" : "Mağazamızdan bir seçki"))
                .toList();
    }
}
