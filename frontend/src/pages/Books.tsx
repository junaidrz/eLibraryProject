import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Book } from '../types';
import { bookService } from '../services/bookService';
import BookCard from '../components/BookCard';
import './Books.css';

const Books: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '');

  const size = 12;

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        let response;
        if (searchQuery) {
          response = await bookService.search(searchQuery, page, size);
        } else if (categoryFilter) {
          response = await bookService.getByCategory(categoryFilter, page, size);
        } else {
          response = await bookService.getAll(page, size);
        }
        setBooks(response.content);
        setTotalPages(response.totalPages);
        setTotalElements(response.totalElements);
      } catch (error) {
        console.error('Failed to fetch books:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, [page, searchQuery, categoryFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(0);
    setSearchParams(searchQuery ? { q: searchQuery } : {});
  };

  return (
    <div className="books-page">
      <div className="container">
        <div className="books-header">
          <h1>Browse Books</h1>
          <p>{totalElements} books found</p>
        </div>

        <div className="books-filters">
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              className="input"
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
          <select
            className="input category-select"
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(0);
            }}
          >
            <option value="">All Categories</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : books.length === 0 ? (
          <div className="empty-state">
            <h3>No books found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="books-grid">
              {books.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button
                  disabled={page === 0}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Previous
                </button>
                <span>Page {page + 1} of {totalPages}</span>
                <button
                  disabled={page >= totalPages - 1}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Books;