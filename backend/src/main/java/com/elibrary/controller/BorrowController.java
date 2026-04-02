package com.elibrary.controller;

import com.elibrary.dto.BorrowRecordDTO;
import com.elibrary.dto.BorrowRequest;
import com.elibrary.entity.User;
import com.elibrary.repository.UserRepository;
import com.elibrary.service.BorrowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/borrows")
@RequiredArgsConstructor
public class BorrowController {

    private final BorrowService borrowService;
    private final UserRepository userRepository;

    @PostMapping
    public ResponseEntity<BorrowRecordDTO> borrowBook(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody BorrowRequest request) {
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(borrowService.borrowBook(user.getId(), request));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<BorrowRecordDTO> returnBook(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable UUID id) {
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(borrowService.returnBook(user.getId(), id));
    }

    @GetMapping("/my")
    public ResponseEntity<Page<BorrowRecordDTO>> getMyBorrows(
            @AuthenticationPrincipal UserDetails userDetails,
            Pageable pageable) {
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        return ResponseEntity.ok(borrowService.getMyBorrows(user.getId(), pageable));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'LIBRARIAN')")
    public ResponseEntity<Page<BorrowRecordDTO>> getAllBorrows(Pageable pageable) {
        return ResponseEntity.ok(borrowService.getAllBorrows(pageable));
    }

    @GetMapping("/overdue")
    @PreAuthorize("hasAnyRole('ADMIN', 'LIBRARIAN')")
    public ResponseEntity<Page<BorrowRecordDTO>> getOverdueBorrows(Pageable pageable) {
        return ResponseEntity.ok(borrowService.getOverdueBorrows(pageable));
    }
}