# eLibrary Management System - Specification

## 1. Project Overview

**Project Name:** eLibrary Management System
**Project Type:** Full-stack web application
**Core Functionality:** A comprehensive digital library system enabling users to browse, search, borrow, and manage digital books with role-based access control.
**Target Users:** Library members, librarians, and administrators

## 2. Technical Stack

- **Backend:** Java 17 with Spring Boot 3.x
- **Frontend:** React 18 with TypeScript, Vite
- **Database:** PostgreSQL 15
- **Authentication:** JWT (JSON Web Tokens)
- **Build Tools:** Maven (backend), npm (frontend)

## 3. Database Schema

### 3.1 Users Table
```
users
├── id (UUID, PK)
├── email (VARCHAR, unique, not null)
├── password (VARCHAR, encrypted, not null)
├── first_name (VARCHAR, not null)
├── last_name (VARCHAR, not null)
├── role (ENUM: ADMIN, LIBRARIAN, MEMBER)
├── phone (VARCHAR, nullable)
├── address (TEXT, nullable)
├── created_at (TIMESTAMP)
├── updated_at (TIMESTAMP)
└── active (BOOLEAN, default true)
```

### 3.2 Categories Table
```
categories
├── id (UUID, PK)
├── name (VARCHAR, not null)
├── description (TEXT, nullable)
└── parent_id (UUID, FK to categories, nullable)
```

### 3.3 Books Table
```
books
├── id (UUID, PK)
├── isbn (VARCHAR, unique, not null)
├── title (VARCHAR, not null)
├── author (VARCHAR, not null)
├── publisher (VARCHAR)
├── published_date (DATE)
├── description (TEXT)
├── cover_image (VARCHAR, file path)
├── total_copies (INTEGER, default 1)
├── available_copies (INTEGER, default 1)
├── category_id (UUID, FK to categories)
├── created_at (TIMESTAMP)
├── updated_at (TIMESTAMP)
└── active (BOOLEAN, default true)
```

### 3.4 Borrow Records Table
```
borrow_records
├── id (UUID, PK)
├── user_id (UUID, FK to users)
├── book_id (UUID, FK to books)
├── borrow_date (TIMESTAMP, not null)
├── due_date (TIMESTAMP, not null)
├── return_date (TIMESTAMP, nullable)
├── status (ENUM: BORROWED, RETURNED, OVERDUE)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

### 3.5 Reservations Table
```
reservations
├── id (UUID, PK)
├── user_id (UUID, FK to users)
├── book_id (UUID, FK to books)
├── reservation_date (TIMESTAMP)
├── expiry_date (TIMESTAMP)
├── status (ENUM: ACTIVE, FULFILLED, CANCELLED, EXPIRED)
├── created_at (TIMESTAMP)
└── updated_at (TIMESTAMP)
```

### 3.6 Notifications Table
```
notifications
├── id (UUID, PK)
├── user_id (UUID, FK to users)
├── title (VARCHAR, not null)
├── message (TEXT, not null)
├── type (ENUM: BORROW, RETURN, OVERDUE, RESERVATION)
├── is_read (BOOLEAN, default false)
├── created_at (TIMESTAMP)
└── read_at (TIMESTAMP, nullable)
```

## 4. Backend API Endpoints

### 4.1 Authentication
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | User login | Public |
| POST | /api/auth/refresh | Refresh JWT token | Authenticated |
| GET | /api/auth/me | Get current user | Authenticated |

### 4.2 Users
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/users | List all users | ADMIN |
| GET | /api/users/{id} | Get user by ID | ADMIN |
| PUT | /api/users/{id} | Update user | ADMIN/Self |
| DELETE | /api/users/{id} | Deactivate user | ADMIN |
| PUT | /api/users/{id}/role | Update user role | ADMIN |

### 4.3 Books
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/books | List books (paginated) | Public |
| GET | /api/books/{id} | Get book details | Public |
| POST | /api/books | Create book | LIBRARIAN, ADMIN |
| PUT | /api/books/{id} | Update book | LIBRARIAN, ADMIN |
| DELETE | /api/books/{id} | Delete book | ADMIN |
| GET | /api/books/search | Search books | Public |
| GET | /api/books/featured | Get featured books | Public |

### 4.4 Categories
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/categories | List categories | Public |
| POST | /api/categories | Create category | ADMIN |
| PUT | /api/categories/{id} | Update category | ADMIN |
| DELETE | /api/categories/{id} | Delete category | ADMIN |

### 4.5 Borrowing
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/borrows | Borrow a book | MEMBER |
| POST | /api/borrows/{id}/return | Return a book | MEMBER, LIBRARIAN |
| GET | /api/borrows/my | Get my borrowings | MEMBER |
| GET | /api/borrows/overdue | Get overdue books | LIBRARIAN, ADMIN |
| GET | /api/borrows | Get all borrow records | LIBRARIAN, ADMIN |

### 4.6 Reservations
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /api/reservations | Create reservation | MEMBER |
| DELETE | /api/reservations/{id} | Cancel reservation | MEMBER |
| GET | /api/reservations/my | Get my reservations | MEMBER |

### 4.7 Notifications
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | /api/notifications | Get user notifications | Authenticated |
| PUT | /api/notifications/{id}/read | Mark as read | Authenticated |
| PUT | /api/notifications/read-all | Mark all as read | Authenticated |

## 5. Frontend Pages

### 5.1 Public Pages
- **Home Page** - Featured books, categories, search bar
- **Book Listing** - Paginated book list with filters
- **Book Details** - Book info, availability, borrow button
- **Login/Register** - Authentication forms

### 5.2 Member Dashboard
- **My Borrowings** - Current/past borrowings
- **My Reservations** - Active/past reservations
- **My Notifications** - Notifications list
- **Profile** - View/edit profile

### 5.3 Librarian Dashboard
- All Member features
- **Manage Books** - Add/Edit/Delete books
- **Manage Borrowing** - View all records, process returns

### 5.4 Admin Dashboard
- All Librarian features
- **Manage Users** - User list, role management
- **Manage Categories** - Category CRUD
- **System Statistics** - Overview dashboard

## 6. Core Features

### 6.1 Authentication
- JWT-based authentication
- Secure password hashing (BCrypt)
- Role-based access control (RBAC)
- Token refresh mechanism

### 6.2 Book Management
- CRUD operations for books
- File upload for book covers
- Category assignment
- Availability tracking

### 6.3 Borrowing System
- Book borrowing with due dates (14 days default)
- Automatic availability update
- Return processing
- Overdue tracking and status updates

### 6.4 Reservation System
- Reserve unavailable books
- Auto-expiry (7 days)
- Notification when book available

### 6.5 Search & Filtering
- Full-text search (title, author, ISBN)
- Filter by category
- Filter by availability
- Sort by title, author, date

### 6.6 Notifications
- Overdue alerts
- Reservation fulfillment
- Borrow/return confirmations

## 7. Error Handling

### HTTP Status Codes
- 200: Success
- 201: Created
- 400: Bad Request (validation errors)
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict (e.g., book not available)
- 500: Internal Server Error

### Error Response Format
```json
{
  "timestamp": "2024-01-15T10:30:00Z",
  "status": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "details": ["Field 'email' is required"]
}
```

## 8. Security Requirements

- Password minimum 8 characters
- JWT expiry: 24 hours (access), 7 days (refresh)
- CORS configuration for frontend origin
- Input validation on all endpoints
- SQL injection prevention (JPA parameterized queries)

## 9. Acceptance Criteria

### Authentication
- [ ] User can register with email and password
- [ ] User can login and receive JWT
- [ ] Protected routes require valid JWT
- [ ] Role-based access enforced

### Books
- [ ] Books are listed with pagination
- [ ] Search finds books by title/author/ISBN
- [ ] Book details show availability
- [ ] Librarians can add/edit/delete books

### Borrowing
- [ ] Members can borrow available books
- [ ] Due date is automatically set
- [ ] Members can return books
- [ ] Availability updates correctly

### Reservations
- [ ] Members can reserve unavailable books
- [ ] Reservations expire after 7 days

### Notifications
- [ ] Users receive overdue notifications
- [ ] Users can view and mark notifications as read