package com.elibrary.repository;

import com.elibrary.entity.Reservation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, UUID> {

    Page<Reservation> findByUserId(UUID userId, Pageable pageable);

    List<Reservation> findByBookIdAndStatus(UUID bookId, Reservation.Status status);

    boolean existsByUserIdAndBookIdAndStatus(UUID userId, UUID bookId, Reservation.Status status);
}