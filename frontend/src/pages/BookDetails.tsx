import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBook } from '../hooks/useBooks';
import { borrowService } from '../services/borrowService';
import { reservationService } from '../services/reservationService';
import './BookDetails.css';

const BookDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { book, loading, error } = useBook(id || '');
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleBorrow = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setActionLoading(true);
    try {
      await borrowService.borrow({ bookId: id || '' });
      setMessage('Book borrowed successfully!');
      setTimeout(() => window.location.reload(), 1500);
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Failed to borrow book');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReserve = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setActionLoading(true);
    try {
      await reservationService.createReservation(id || '');
      setMessage('Book reserved successfully!');
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Failed to reserve book');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!book) return <div className="error">Book not found</div>;

  const isAvailable = book.availableCopies > 0;

  return (
    <div className="book-details">
      <div className="container">
        <div className="book-details-card">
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
            <h1>{book.title}</h1>
            <p className="book-author">by {book.author}</p>

            {book.category && (
              <span className="badge badge-info">{book.category.name}</span>
            )}

            <div className="book-meta-details">
              {book.publisher && (
                <div className="meta-item">
                  <strong>Publisher:</strong> {book.publisher}
                </div>
              )}
              {book.publishedDate && (
                <div className="meta-item">
                  <strong>Published:</strong> {new Date(book.publishedDate).getFullYear()}
                </div>
              )}
              <div className="meta-item">
                <strong>ISBN:</strong> {book.isbn}
              </div>
              <div className="meta-item">
                <strong>Availability:</strong>
                <span className={isAvailable ? 'available' : 'unavailable'}>
                  {isAvailable ? `${book.availableCopies} of ${book.totalCopies} available` : 'Not available'}
                </span>
              </div>
            </div>

            {book.description && (
              <div className="book-description">
                <h3>Description</h3>
                <p>{book.description}</p>
              </div>
            )}

            {message && <div className="message">{message}</div>}

            <div className="book-actions">
              {user?.role === 'MEMBER' && (
                isAvailable ? (
                  <button
                    className="btn btn-primary"
                    onClick={handleBorrow}
                    disabled={actionLoading}
                  >
                    {actionLoading ? 'Processing...' : 'Borrow This Book'}
                  </button>
                ) : (
                  <button
                    className="btn btn-secondary"
                    onClick={handleReserve}
                    disabled={actionLoading}
                  >
                    {actionLoading ? 'Processing...' : 'Reserve This Book'}
                  </button>
                )
              )}
              <button className="btn btn-secondary" onClick={() => navigate('/books')}>
                Back to Books
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;