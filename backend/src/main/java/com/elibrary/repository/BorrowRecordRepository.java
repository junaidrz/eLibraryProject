package com.elibrary.repository;

import com.elibrary.entity.BorrowRecord;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, UUID> {

    Page<BorrowRecord> findByUserId(UUID userId, Pageable pageable);

    Page<BorrowRecord> findByStatus(BorrowRecord.Status status, Pageable pageable);

    @Query("SELECT br FROM BorrowRecord br WHERE br.status = 'BORROWED' AND br.dueDate < :now")
    List<BorrowRecord> findOverdueBooks(@Param("now") LocalDateTime now);

    @Query("SELECT br FROM BorrowRecord br WHERE br.book.id = :bookId AND br.status = 'BORROWED'")
    List<BorrowRecord> findActiveBorrowByBookId(@Param("bookId") UUID bookId);

    @Query("SELECT br FROM BorrowRecord br WHERE br.user.id = :userId AND br.status = 'BORROWED'")
    List<BorrowRecord> findActiveBorrowByUserId(@Param("userId") UUID userId);

    boolean existsByUserIdAndBookIdAndStatus(UUID userId, UUID bookId, BorrowRecord.Status status);
}