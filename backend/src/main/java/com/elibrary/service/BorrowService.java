package com.elibrary.service;

import com.elibrary.dto.BorrowRecordDTO;
import com.elibrary.dto.BorrowRequest;
import com.elibrary.entity.Book;
import com.elibrary.entity.BorrowRecord;
import com.elibrary.entity.Notification;
import com.elibrary.entity.User;
import com.elibrary.exception.BadRequestException;
import com.elibrary.exception.BookNotAvailableException;
import com.elibrary.exception.ResourceNotFoundException;
import com.elibrary.repository.BookRepository;
import com.elibrary.repository.BorrowRecordRepository;
import com.elibrary.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BorrowService {

    private final BorrowRecordRepository borrowRecordRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final BookService bookService;
    private final NotificationService notificationService;

    private static final int BORROW_DURATION_DAYS = 14;

    @Transactional
    public BorrowRecordDTO borrowBook(UUID userId, BorrowRequest request) {
        if (borrowRecordRepository.existsByUserIdAndBookIdAndStatus(userId, request.getBookId(), BorrowRecord.Status.BORROWED)) {
            throw new BadRequestException("You already have an active borrowing for this book");
        }

        Book book = bookRepository.findById(request.getBookId())
                .orElseThrow(() -> new ResourceNotFoundException("Book", "id", request.getBookId()));

        if (book.getAvailableCopies() <= 0) {
            throw new BookNotAvailableException("Book is not available for borrowing");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        LocalDateTime now = LocalDateTime.now();
        LocalDateTime dueDate = now.plusDays(BORROW_DURATION_DAYS);

        BorrowRecord record = BorrowRecord.builder()
                .user(user)
                .book(book)
                .borrowDate(now)
                .dueDate(dueDate)
                .status(BorrowRecord.Status.BORROWED)
                .build();

        bookService.updateAvailability(book.getId(), -1);

        record = borrowRecordRepository.save(record);

        notificationService.createNotification(
                user,
                "Book Borrowed",
                "You have borrowed '" + book.getTitle() + "'. Due date: " + dueDate.toLocalDate(),
                Notification.NotificationType.BORROW
        );

        return BorrowRecordDTO.fromEntity(record);
    }

    @Transactional
    public BorrowRecordDTO returnBook(UUID userId, UUID borrowId) {
        BorrowRecord record = borrowRecordRepository.findById(borrowId)
                .orElseThrow(() -> new ResourceNotFoundException("BorrowRecord", "id", borrowId));

        if (!record.getUser().getId().equals(userId) &&
            record.getUser().getRole() != User.Role.LIBRARIAN &&
            record.getUser().getRole() != User.Role.ADMIN) {
            throw new BadRequestException("You are not authorized to return this book");
        }

        if (record.getStatus() == BorrowRecord.Status.RETURNED) {
            throw new BadRequestException("Book has already been returned");
        }

        record.setReturnDate(LocalDateTime.now());
        record.setStatus(BorrowRecord.Status.RETURNED);

        bookService.updateAvailability(record.getBook().getId(), 1);

        record = borrowRecordRepository.save(record);

        notificationService.createNotification(
                record.getUser(),
                "Book Returned",
                "You have returned '" + record.getBook().getTitle() + "'",
                Notification.NotificationType.RETURN
        );

        return BorrowRecordDTO.fromEntity(record);
    }

    public Page<BorrowRecordDTO> getMyBorrows(UUID userId, Pageable pageable) {
        return borrowRecordRepository.findByUserId(userId, pageable)
                .map(BorrowRecordDTO::fromEntity);
    }

    public Page<BorrowRecordDTO> getAllBorrows(Pageable pageable) {
        return borrowRecordRepository.findAll(pageable)
                .map(BorrowRecordDTO::fromEntity);
    }

    public Page<BorrowRecordDTO> getOverdueBorrows(Pageable pageable) {
        return borrowRecordRepository.findByStatus(BorrowRecord.Status.OVERDUE, pageable)
                .map(BorrowRecordDTO::fromEntity);
    }

    @Scheduled(fixedRate = 86400000)
    @Transactional
    public void updateOverdueBooks() {
        LocalDateTime now = LocalDateTime.now();
        List<BorrowRecord> overdueRecords = borrowRecordRepository.findOverdueBooks(now);

        for (BorrowRecord record : overdueRecords) {
            record.setStatus(BorrowRecord.Status.OVERDUE);
            borrowRecordRepository.save(record);

            notificationService.createNotification(
                    record.getUser(),
                    "Book Overdue",
                    "Your borrowed book '" + record.getBook().getTitle() + "' is overdue. Please return it as soon as possible.",
                    Notification.NotificationType.OVERDUE
            );
        }
    }
}