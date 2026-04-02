import React from 'react';
import { Link } from 'react-router-dom';
import { Book } from '../types';
import './BookCard.css';

interface BookCardProps {
  book: Book;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const isAvailable = book.availableCopies > 0;

  return (
    <div className="book-card">
      <div className="book-cover">
        {book.coverImage ? (
          <img src={book.coverImage} alt={book.title} />
        ) : (
          <div className="book-cover-placeholder">
            <span>{book.title.charAt(0)}</span>
          </div>
        )}
      </div>
      <div className="book-info">
        <h3 className="book-title">
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="book-author">{book.author}</p>
        <div className="book-meta">
          {book.category && <span className="book-category">{book.category.name}</span>}
          <span className={`book-availability ${isAvailable ? 'available' : 'unavailable'}`}>
            {isAvailable ? `${book.availableCopies} Available` : 'Not Available'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;