package com.elibrary.service;

import com.elibrary.dto.BookDTO;
import com.elibrary.dto.BookRequest;
import com.elibrary.entity.Book;
import com.elibrary.entity.Category;
import com.elibrary.exception.ResourceNotFoundException;
import com.elibrary.repository.BookRepository;
import com.elibrary.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;
    private final CategoryRepository categoryRepository;

    public Page<BookDTO> getAllBooks(Pageable pageable) {
        return bookRepository.findByActiveTrue(pageable).map(BookDTO::fromEntity);
    }

    public BookDTO getBookById(UUID id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book", "id", id));
        return BookDTO.fromEntity(book);
    }

    public Page<BookDTO> searchBooks(String query, Pageable pageable) {
        return bookRepository.searchBooks(query, pageable).map(BookDTO::fromEntity);
    }

    public Page<BookDTO> getBooksByCategory(UUID categoryId, Pageable pageable) {
        return bookRepository.findByCategoryId(categoryId, pageable).map(BookDTO::fromEntity);
    }

    public Page<BookDTO> getAvailableBooks(Pageable pageable) {
        return bookRepository.findAvailableBooks(pageable).map(BookDTO::fromEntity);
    }

    public List<BookDTO> getFeaturedBooks(Pageable pageable) {
        return bookRepository.findFeaturedBooks(pageable).stream().map(BookDTO::fromEntity).toList();
    }

    @Transactional
    public BookDTO createBook(BookRequest request) {
        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
        }

        Book book = Book.builder()
                .isbn(request.getIsbn())
                .title(request.getTitle())
                .author(request.getAuthor())
                .publisher(request.getPublisher())
                .publishedDate(request.getPublishedDate() != null ? LocalDate.parse(request.getPublishedDate()) : null)
                .description(request.getDescription())
                .coverImage(request.getCoverImage())
                .totalCopies(request.getTotalCopies() != null ? request.getTotalCopies() : 1)
                .availableCopies(request.getTotalCopies() != null ? request.getTotalCopies() : 1)
                .category(category)
                .build();

        book = bookRepository.save(book);
        return BookDTO.fromEntity(book);
    }

    @Transactional
    public BookDTO updateBook(UUID id, BookRequest request) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book", "id", id));

        Category category = null;
        if (request.getCategoryId() != null) {
            category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
        }

        book.setIsbn(request.getIsbn());
        book.setTitle(request.getTitle());
        book.setAuthor(request.getAuthor());
        book.setPublisher(request.getPublisher());
        if (request.getPublishedDate() != null) {
            book.setPublishedDate(LocalDate.parse(request.getPublishedDate()));
        }
        book.setDescription(request.getDescription());
        book.setCoverImage(request.getCoverImage());
        if (request.getTotalCopies() != null) {
            int diff = request.getTotalCopies() - book.getTotalCopies();
            book.setTotalCopies(request.getTotalCopies());
            book.setAvailableCopies(Math.max(0, book.getAvailableCopies() + diff));
        }
        book.setCategory(category);

        book = bookRepository.save(book);
        return BookDTO.fromEntity(book);
    }

    @Transactional
    public void deleteBook(UUID id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book", "id", id));
        book.setActive(false);
        bookRepository.save(book);
    }

    @Transactional
    public void updateAvailability(UUID id, int change) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book", "id", id));
        book.setAvailableCopies(book.getAvailableCopies() + change);
        bookRepository.save(book);
    }
}