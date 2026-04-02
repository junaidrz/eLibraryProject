import React, { useState, useEffect } from 'react';
import { bookService } from '../services/bookService';
import { categoryService } from '../services/categoryService';
import { Book, Category, BookRequest } from '../types';
import BookCard from '../components/BookCard';
import './AdminBooks.css';

const AdminBooks: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<BookRequest>({
    isbn: '',
    title: '',
    author: '',
    publisher: '',
    publishedDate: '',
    description: '',
    totalCopies: 1,
    categoryId: '',
  });

  useEffect(() => {
    fetchBooks();
    fetchCategories();
  }, [page]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await bookService.getAll(page, 12);
      setBooks(response.content);
      setTotalPages(response.totalPages);
    } catch (error) {
      console.error('Failed to fetch books:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAll();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingBook) {
        await bookService.update(editingBook.id, formData);
      } else {
        await bookService.create(formData);
      }
      setShowModal(false);
      resetForm();
      fetchBooks();
    } catch (error) {
      console.error('Failed to save book:', error);
    }
  };

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setFormData({
      isbn: book.isbn,
      title: book.title,
      author: book.author,
      publisher: book.publisher || '',
      publishedDate: book.publishedDate || '',
      description: book.description || '',
      totalCopies: book.totalCopies,
      categoryId: book.category?.id || '',
    });
    setShowModal(true);
  };

  const handleDelete = async (bookId: string) => {
    if (!confirm('Are you sure you want to delete this book?')) return;
    try {
      await bookService.delete(bookId);
      fetchBooks();
    } catch (error) {
      console.error('Failed to delete book:', error);
    }
  };

  const resetForm = () => {
    setEditingBook(null);
    setFormData({
      isbn: '',
      title: '',
      author: '',
      publisher: '',
      publishedDate: '',
      description: '',
      totalCopies: 1,
      categoryId: '',
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'totalCopies' ? parseInt(value) || 1 : value,
    }));
  };

  return (
    <div className="admin-books">
      <div className="container">
        <div className="admin-header">
          <h1>Book Management</h1>
          <button className="btn btn-primary" onClick={() => { resetForm(); setShowModal(true); }}>
            Add New Book
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            <div className="books-grid">
              {books.map((book) => (
                <div key={book.id} className="book-item">
                  <BookCard book={book} />
                  <div className="book-actions">
                    <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(book)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(book.id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button disabled={page === 0} onClick={() => setPage((p) => p - 1)}>
                  Previous
                </button>
                <span>Page {page + 1} of {totalPages}</span>
                <button disabled={page >= totalPages - 1} onClick={() => setPage((p) => p + 1)}>
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {showModal && (
          <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
              <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="label">ISBN *</label>
                    <input
                      type="text"
                      name="isbn"
                      className="input"
                      value={formData.isbn}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="label">Total Copies *</label>
                    <input
                      type="number"
                      name="totalCopies"
                      className="input"
                      value={formData.totalCopies}
                      onChange={handleChange}
                      min={1}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="label">Title *</label>
                  <input
                    type="text"
                    name="title"
                    className="input"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="label">Author *</label>
                  <input
                    type="text"
                    name="author"
                    className="input"
                    value={formData.author}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="label">Publisher</label>
                    <input
                      type="text"
                      name="publisher"
                      className="input"
                      value={formData.publisher}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label className="label">Published Date</label>
                    <input
                      type="date"
                      name="publishedDate"
                      className="input"
                      value={formData.publishedDate}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="label">Category</label>
                  <select
                    name="categoryId"
                    className="input"
                    value={formData.categoryId}
                    onChange={handleChange}
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="label">Description</label>
                  <textarea
                    name="description"
                    className="input"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="modal-actions">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingBook ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminBooks;