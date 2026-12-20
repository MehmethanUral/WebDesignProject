package com.ecommerce.store.repository;

import com.ecommerce.store.entity.ReadingListItem;
import com.ecommerce.store.entity.User;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ReadingListRepository extends JpaRepository<ReadingListItem, Long> {

    /** Kullanıcının okuma listesi, son değişen en üstte. Kitaplar aynı sorguda gelir. */
    @EntityGraph(attributePaths = {"book"})
    List<ReadingListItem> findByUserOrderByUpdatedAtDesc(User user);

    Optional<ReadingListItem> findByUserAndBookId(User user, Long bookId);
}
