package com.elibrary.dto;

import com.elibrary.entity.BorrowRecord;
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
public class BorrowRecordDTO {

    private UUID id;
    private UserDTO user;
    private BookDTO book;
    private LocalDateTime borrowDate;
    private LocalDateTime dueDate;
    private LocalDateTime returnDate;
    private BorrowRecord.Status status;

    public static BorrowRecordDTO fromEntity(BorrowRecord record) {
        return BorrowRecordDTO.builder()
                .id(record.getId())
                .user(UserDTO.fromEntity(record.getUser()))
                .book(BookDTO.fromEntity(record.getBook()))
                .borrowDate(record.getBorrowDate())
                .dueDate(record.getDueDate())
                .returnDate(record.getReturnDate())
                .status(record.getStatus())
                .build();
    }
}
