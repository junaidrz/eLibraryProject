export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'ADMIN' | 'LIBRARIAN' | 'MEMBER';
  phone?: string;
  address?: string;
  createdAt: string;
  active: boolean;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  parentId?: string;
}

export interface Book {
  id: string;
  isbn: string;
  title: string;
  author: string;
  publisher?: string;
  publishedDate?: string;
  description?: string;
  coverImage?: string;
  totalCopies: number;
  availableCopies: number;
  category?: Category;
  createdAt: string;
  active: boolean;
}

export interface BorrowRecord {
  id: string;
  user: User;
  book: Book;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'BORROWED' | 'RETURNED' | 'OVERDUE';
}

export interface Reservation {
  id: string;
  user: User;
  book: Book;
  reservationDate: string;
  expiryDate: string;
  status: 'ACTIVE' | 'FULFILLED' | 'CANCELLED' | 'EXPIRED';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'BORROW' | 'RETURN' | 'OVERDUE' | 'RESERVATION';
  isRead: boolean;
  createdAt: string;
  readAt?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  address?: string;
}

export interface BookRequest {
  isbn: string;
  title: string;
  author: string;
  publisher?: string;
  publishedDate?: string;
  description?: string;
  coverImage?: string;
  totalCopies?: number;
  categoryId?: string;
}

export interface BorrowRequest {
  bookId: string;
}

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}