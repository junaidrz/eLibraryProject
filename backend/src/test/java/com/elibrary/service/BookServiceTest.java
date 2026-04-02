package com.elibrary.service;

import com.elibrary.dto.BookDTO;
import com.elibrary.dto.BookRequest;
import com.elibrary.entity.Book;
import com.elibrary.exception.ResourceNotFoundException;
import com.elibrary.repository.BookRepository;
import com.elibrary.repository.CategoryRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BookServiceTest {

    @Mock
    private BookRepository bookRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private BookService bookService;

    private Book testBook;
    private BookRequest bookRequest;
    private UUID bookId;

    @BeforeEach
    void setUp() {
        bookId = UUID.randomUUID();
        testBook = Book.builder()
                .id(bookId)
                .isbn("978-0-13-468599-1")
                .title("Test Book")
                .author("Test Author")
                .publisher("Test Publisher")
                .publishedDate(LocalDate.of(2023, 1, 1))
                .description("Test Description")
                .totalCopies(5)
                .availableCopies(3)
                .active(true)
                .build();

        bookRequest = BookRequest.builder()
                .isbn("978-0-13-468599-1")
                .title("Test Book")
                .author("Test Author")
                .publisher("Test Publisher")
                .publishedDate("2023-01-01")
                .description("Test Description")
                .totalCopies(5)
                .build();
    }

    @Test
    void getBookById_Success() {
        when(bookRepository.findById(bookId)).thenReturn(Optional.of(testBook));

        BookDTO result = bookService.getBookById(bookId);

        assertNotNull(result);
        assertEquals(bookId, result.getId());
        assertEquals("Test Book", result.getTitle());
    }

    @Test
    void getBookById_NotFound_ThrowsException() {
        when(bookRepository.findById(any())).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> bookService.getBookById(UUID.randomUUID()));
    }

    @Test
    void createBook_Success() {
        when(bookRepository.save(any())).thenReturn(testBook);

        BookDTO result = bookService.createBook(bookRequest);

        assertNotNull(result);
        assertEquals("Test Book", result.getTitle());
        verify(bookRepository).save(any());
    }

    @Test
    void updateBook_Success() {
        when(bookRepository.findById(bookId)).thenReturn(Optional.of(testBook));
        when(bookRepository.save(any())).thenReturn(testBook);

        BookRequest updateRequest = BookRequest.builder()
                .isbn("978-0-13-468599-1")
                .title("Updated Book")
                .author("Updated Author")
                .build();

        BookDTO result = bookService.updateBook(bookId, updateRequest);

        assertNotNull(result);
        verify(bookRepository).save(any());
    }

    @Test
    void deleteBook_Success() {
        when(bookRepository.findById(bookId)).thenReturn(Optional.of(testBook));
        when(bookRepository.save(any())).thenReturn(testBook);

        bookService.deleteBook(bookId);

        verify(bookRepository).save(any());
        assertFalse(testBook.getActive());
    }

    @Test
    void updateAvailability_Success() {
        when(bookRepository.findById(bookId)).thenReturn(Optional.of(testBook));
        when(bookRepository.save(any())).thenReturn(testBook);

        bookService.updateAvailability(bookId, -1);

        verify(bookRepository).save(any());
    }
}
