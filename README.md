# eLibrary Management System

A comprehensive digital library system enabling users to browse, search, borrow, and manage digital books with role-based access control.

## Features

- **User Authentication**: JWT-based authentication with role-based access (Admin, Librarian, Member)
- **Book Management**: CRUD operations for books with categories and search
- **Borrowing System**: Borrow/return functionality with due date tracking
- **Reservation System**: Reserve unavailable books with auto-expiry
- **Notifications**: Overdue alerts and reservation notifications
- **Responsive UI**: Modern React-based frontend with Tailwind-inspired styling

## Tech Stack

- **Backend**: Java 17, Spring Boot 3.x, Spring Security, JPA
- **Frontend**: React 18, TypeScript, Vite, React Router
- **Database**: PostgreSQL 15
- **Authentication**: JWT (JSON Web Tokens)
- **Containerization**: Docker, Docker Compose

## Quick Start

### Prerequisites

- Java 17+
- Node.js 18+
- Maven 3.8+
- PostgreSQL 15+
- Docker (optional)

### Database Setup

1. Create a PostgreSQL database named `elibrary`
2. Update database credentials in `backend/src/main/resources/application.properties`

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Using Docker

```bash
docker-compose up -d
```

## Default Users

The system creates default users on startup:

| Email | Password | Role |
|-------|----------|------|
| admin@elibrary.com | admin123 | ADMIN |
| librarian@elibrary.com | librarian123 | LIBRARIAN |
| member@elibrary.com | member123 | MEMBER |

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user

### Books
- `GET /api/books` - List all books
- `GET /api/books/{id}` - Get book details
- `GET /api/books/search?q=` - Search books
- `POST /api/books` - Create book (Librarian/Admin)
- `PUT /api/books/{id}` - Update book (Librarian/Admin)
- `DELETE /api/books/{id}` - Delete book (Admin)

### Borrowing
- `POST /api/borrows` - Borrow a book
- `POST /api/borrows/{id}/return` - Return a book
- `GET /api/borrows/my` - Get my borrowings

### Reservations
- `POST /api/reservations` - Create reservation
- `DELETE /api/reservations/{id}` - Cancel reservation

### Notifications
- `GET /api/notifications` - Get notifications
- `PUT /api/notifications/{id}/read` - Mark as read

## Project Structure

```
elibrary-project/
├── backend/
│   ├── src/main/java/com/elibrary/
│   │   ├── config/          # Configuration classes
│   │   ├── controller/       # REST controllers
│   │   ├── dto/             # Data transfer objects
│   │   ├── entity/          # JPA entities
│   │   ├── exception/       # Exception handling
│   │   ├── repository/      # JPA repositories
│   │   ├── security/        # JWT & security
│   │   └── service/         # Business logic
│   └── src/test/            # Unit tests
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── context/         # React context
│   │   ├── hooks/           # Custom hooks
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   └── types/           # TypeScript types
│   └── ...
├── docker-compose.yml
├── Dockerfile
└── SPEC.md
```

## Testing

```bash
# Backend tests
cd backend
mvn test

# Frontend build
cd frontend
npm run build
```

## License

MIT License# eLibraryProject
