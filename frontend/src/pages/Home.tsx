import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookService } from '../services/bookService';
import { categoryService } from '../services/categoryService';
import BookCard from '../components/BookCard';
import { Book, Category } from '../types';
import './Home.css';

const Home: React.FC = () => {
  const [featuredBooks, setFeaturedBooks] = useState<Book[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [booksData, categoriesData] = await Promise.all([
          bookService.getFeatured(8),
          categoryService.getAll(),
        ]);
        setFeaturedBooks(booksData.content);
        setCategories(categoriesData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/books?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to eLibrary</h1>
          <p>Discover, borrow, and enjoy digital books from our extensive collection</p>
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              className="search-input"
              placeholder="Search by title, author, or ISBN..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Search</button>
          </form>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <h2>Browse by Category</h2>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/books?category=${category.id}`}
                className="category-card"
              >
                <h3>{category.name}</h3>
                {category.description && <p>{category.description}</p>}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <h2>Featured Books</h2>
          {loading ? (
            <div className="loading">Loading...</div>
          ) : (
            <div className="books-grid">
              {featuredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
          <div className="text-center mt-3">
            <Link to="/books" className="btn btn-secondary">View All Books</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;