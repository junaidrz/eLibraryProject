package com.elibrary.service;

import com.elibrary.dto.ReservationDTO;
import com.elibrary.entity.Book;
import com.elibrary.entity.Notification;
import com.elibrary.entity.Reservation;
import com.elibrary.entity.User;
import com.elibrary.exception.BadRequestException;
import com.elibrary.exception.ResourceNotFoundException;
import com.elibrary.repository.BookRepository;
import com.elibrary.repository.ReservationRepository;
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
public class ReservationService {

    private final ReservationRepository reservationRepository;
    private final BookRepository bookRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    private static final int RESERVATION_EXPIRY_DAYS = 7;

    @Transactional
    public ReservationDTO createReservation(UUID userId, UUID bookId) {
        if (reservationRepository.existsByUserIdAndBookIdAndStatus(userId, bookId, Reservation.Status.ACTIVE)) {
            throw new BadRequestException("You already have an active reservation for this book");
        }

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book", "id", bookId));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expiryDate = now.plusDays(RESERVATION_EXPIRY_DAYS);

        Reservation reservation = Reservation.builder()
                .user(user)
                .book(book)
                .reservationDate(now)
                .expiryDate(expiryDate)
                .status(Reservation.Status.ACTIVE)
                .build();

        reservation = reservationRepository.save(reservation);

        notificationService.createNotification(
                user,
                "Reservation Confirmed",
                "Your reservation for '" + book.getTitle() + "' has been confirmed. It will expire on " + expiryDate.toLocalDate(),
                Notification.NotificationType.RESERVATION
        );

        return ReservationDTO.fromEntity(reservation);
    }

    @Transactional
    public void cancelReservation(UUID userId, UUID reservationId) {
        Reservation reservation = reservationRepository.findById(reservationId)
                .orElseThrow(() -> new ResourceNotFoundException("Reservation", "id", reservationId));

        if (!reservation.getUser().getId().equals(userId)) {
            throw new BadRequestException("You are not authorized to cancel this reservation");
        }

        if (reservation.getStatus() != Reservation.Status.ACTIVE) {
            throw new BadRequestException("Reservation is not active");
        }

        reservation.setStatus(Reservation.Status.CANCELLED);
        reservationRepository.save(reservation);
    }

    public Page<ReservationDTO> getMyReservations(UUID userId, Pageable pageable) {
        return reservationRepository.findByUserId(userId, pageable)
                .map(ReservationDTO::fromEntity);
    }

    @Scheduled(fixedRate = 86400000)
    @Transactional
    public void expireReservations() {
        LocalDateTime now = LocalDateTime.now();
        List<Reservation> activeReservations = reservationRepository.findAll().stream()
                .filter(r -> r.getStatus() == Reservation.Status.ACTIVE && r.getExpiryDate().isBefore(now))
                .toList();

        for (Reservation reservation : activeReservations) {
            reservation.setStatus(Reservation.Status.EXPIRED);
            reservationRepository.save(reservation);

            notificationService.createNotification(
                    reservation.getUser(),
                    "Reservation Expired",
                    "Your reservation for '" + reservation.getBook().getTitle() + "' has expired",
                    Notification.NotificationType.RESERVATION
            );
        }
    }
}