import { useState, useEffect, useCallback } from 'react';
import { Book, PageResponse } from '../types';
import { bookService } from '../services/bookService';

export const useBooks = (initialPage = 0, initialSize = 12) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const response: PageResponse<Book> = await bookService.getAll(page, initialSize);
      setBooks(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
    } catch (err) {
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  }, [page, initialSize]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const searchBooks = async (query: string) => {
    try {
      setLoading(true);
      const response = await bookService.search(query, 0, initialSize);
      setBooks(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
      setPage(0);
    } catch {
      setError('Failed to search books');
    } finally {
      setLoading(false);
    }
  };

  return { books, loading, error, page, setPage, totalPages, totalElements, searchBooks, refetch: fetchBooks };
};

export const useBook = (id: string) => {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    bookService.getById(id)
      .then(setBook)
      .catch(() => setError('Failed to load book'))
      .finally(() => setLoading(false));
  }, [id]);

  return { book, loading, error };
};