import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMyBorrows } from '../hooks/useBorrows';
import { notificationService } from '../services/notificationService';
import { BorrowRecord, Notification } from '../types';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { borrows, loading: borrowsLoading, refetch } = useMyBorrows(0, 5);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loadingNotifications, setLoadingNotifications] = useState(true);

  useEffect(() => {
    notificationService.getAll(0, 5)
      .then((data) => setNotifications(data.content))
      .catch(() => {})
      .finally(() => setLoadingNotifications(false));
  }, []);

  const handleReturn = async (borrowId: string) => {
    try {
      await fetch(`/api/borrows/${borrowId}/return`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`,
        },
      });
      refetch();
    } catch (error) {
      console.error('Failed to return book:', error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'BORROWED':
        return <span className="badge badge-success">Borrowed</span>;
      case 'OVERDUE':
        return <span className="badge badge-danger">Overdue</span>;
      case 'RETURNED':
        return <span className="badge badge-info">Returned</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Welcome, {user?.firstName} {user?.lastName}</h1>
          <span className="badge badge-info">{user?.role}</span>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <div className="section-header">
              <h2>My Borrowings</h2>
              <Link to="/my-borrows" className="btn btn-secondary">View All</Link>
            </div>

            {borrowsLoading ? (
              <div className="loading">Loading...</div>
            ) : borrows.length === 0 ? (
              <div className="empty-state">
                <p>You haven't borrowed any books yet.</p>
                <Link to="/books" className="btn btn-primary mt-2">Browse Books</Link>
              </div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>Book</th>
                    <th>Borrow Date</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {borrows.map((record: BorrowRecord) => (
                    <tr key={record.id}>
                      <td>
                        <Link to={`/books/${record.book.id}`}>{record.book.title}</Link>
                      </td>
                      <td>{formatDate(record.borrowDate)}</td>
                      <td>{formatDate(record.dueDate)}</td>
                      <td>{getStatusBadge(record.status)}</td>
                      <td>
                        {record.status === 'BORROWED' && (
                          <button
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleReturn(record.id)}
                          >
                            Return
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="dashboard-section">
            <div className="section-header">
              <h2>Notifications</h2>
              <Link to="/notifications" className="btn btn-secondary">View All</Link>
            </div>

            {loadingNotifications ? (
              <div className="loading">Loading...</div>
            ) : notifications.length === 0 ? (
              <div className="empty-state">
                <p>No notifications</p>
              </div>
            ) : (
              <div className="notifications-list">
                {notifications.map((notification: Notification) => (
                  <div key={notification.id} className={`notification-item ${notification.isRead ? '' : 'unread'}`}>
                    <h4>{notification.title}</h4>
                    <p>{notification.message}</p>
                    <small>{formatDate(notification.createdAt)}</small>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {(user?.role === 'ADMIN' || user?.role === 'LIBRARIAN') && (
          <div className="admin-section mt-3">
            <h2>Administrative Tasks</h2>
            <div className="admin-links">
              <Link to="/admin/books" className="btn btn-primary">Manage Books</Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin/users" className="btn btn-primary">Manage Users</Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;