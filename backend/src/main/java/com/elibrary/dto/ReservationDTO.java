package com.elibrary.dto;

import com.elibrary.entity.Reservation;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationDTO {

    private UUID id;
    private UserDTO user;
    private BookDTO book;
    private LocalDateTime reservationDate;
    private LocalDateTime expiryDate;
    private Reservation.Status status;

    public static ReservationDTO fromEntity(Reservation reservation) {
        return ReservationDTO.builder()
                .id(reservation.getId())
                .user(UserDTO.fromEntity(reservation.getUser()))
                .book(BookDTO.fromEntity(reservation.getBook()))
                .reservationDate(reservation.getReservationDate())
                .expiryDate(reservation.getExpiryDate())
                .status(reservation.getStatus())
                .build();
    }
}
