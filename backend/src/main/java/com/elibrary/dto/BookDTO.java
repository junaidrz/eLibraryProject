package com.elibrary.dto;

import com.elibrary.entity.Book;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookDTO {

    private UUID id;
    private String isbn;
    private String title;
    private String author;
    private String publisher;
    private LocalDate publishedDate;
    private String description;
    private String coverImage;
    private Integer totalCopies;
    private Integer availableCopies;
    private CategoryDTO category;
    private LocalDateTime createdAt;
    private Boolean active;

    public static BookDTO fromEntity(Book book) {
        return BookDTO.builder()
                .id(book.getId())
                .isbn(book.getIsbn())
                .title(book.getTitle())
                .author(book.getAuthor())
                .publisher(book.getPublisher())
                .publishedDate(book.getPublishedDate())
                .description(book.getDescription())
                .coverImage(book.getCoverImage())
                .totalCopies(book.getTotalCopies())
                .availableCopies(book.getAvailableCopies())
                .category(book.getCategory() != null ? CategoryDTO.fromEntity(book.getCategory()) : null)
                .createdAt(book.getCreatedAt())
                .active(book.getActive())
                .build();
    }
}
