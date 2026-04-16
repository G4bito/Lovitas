import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from '../components/LoadingSpinner';
import BookingCard from '../components/BookingCard';
import {
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
} from '../services/bookingService';
import { getAllUsers } from '../services/userService';
import { db } from '../config/firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [activeTab, setActiveTab] = useState('bookings');
  const [pendingCount, setPendingCount] = useState(0);
  const [initialLoad, setInitialLoad] = useState(true);

  const { userRole } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [bookingsData, usersData] = await Promise.all([
          getAllBookings(),
          getAllUsers(),
        ]);
        setBookings(bookingsData);
        setUsers(usersData.filter((u) => !u.deleted));
        setInitialLoad(false);
      } catch (error) {
        showToast(error.message || 'Failed to load data', 'error');
      } finally {
        setIsLoading(false);
      }
    }
    if (userRole === 'admin') fetchData();
  }, [userRole, showToast]);

  // Real-time listener for pending bookings
  useEffect(() => {
    if (userRole !== 'admin') return;

    const q = query(
      collection(db, 'bookings'),
      where('status', '==', 'pending')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const pendingBookings = [];
      snapshot.forEach((doc) => {
        pendingBookings.push({ id: doc.id, ...doc.data() });
      });
      
      // Check if new bookings arrived
      if (!initialLoad && pendingBookings.length > pendingCount) {
        const newCount = pendingBookings.length - pendingCount;
        showToast(`${newCount} new booking${newCount > 1 ? 's' : ''} arrived!`, 'success');
      }
      
      setPendingCount(pendingBookings.length);
    });

    return () => unsubscribe();
  }, [userRole, initialLoad, pendingCount, showToast]);

  const getFilteredBookings = () => {
    return bookings.filter((booking) => {
      const statusMatch = filter === 'all' || booking.status === filter;
      const dateMatch = !dateFilter || booking.date === dateFilter;
      return statusMatch && dateMatch;
    });
  };

  const handleApproveBooking = async (bookingId) => {
    try {
      await updateBookingStatus(bookingId, 'approved');
      setBookings((prev) => prev.map((b) => b.id === bookingId ? { ...b, status: 'approved' } : b));
      showToast('Booking approved!', 'success');
    } catch (error) {
      showToast(error.message || 'Failed to approve booking', 'error');
    }
  };

  const handleRejectBooking = async (bookingId) => {
    try {
      await updateBookingStatus(bookingId, 'rejected');
      setBookings((prev) => prev.map((b) => b.id === bookingId ? { ...b, status: 'rejected' } : b));
      showToast('Booking rejected', 'success');
    } catch (error) {
      showToast(error.message || 'Failed to reject booking', 'error');
    }
  };

  const handleCancelBooking = async (bookingId) => {
    const confirmed = window.confirm('Cancel this booking?');
    if (!confirmed) return;
    try {
      await cancelBooking(bookingId);
      setBookings((prev) => prev.map((b) => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
      showToast('Booking cancelled', 'success');
    } catch (error) {
      showToast(error.message || 'Failed to cancel booking', 'error');
    }
  };

  const filteredBookings = getFilteredBookings();

  const stats = {
    totalBookings: bookings.length,
    pending: pendingCount || bookings.filter((b) => b.status === 'pending').length,
    approved: bookings.filter((b) => b.status === 'approved').length,
    totalUsers: users.length,
  };

  return (
    <div className="lovitas-dashboard">
      {/* Header */}
      <div className="lovitas-dashboard-header">
        <div className="lovitas-dashboard-header-inner">
          <div>
            <p className="lovitas-dashboard-greeting">🌴 Admin Management</p>
            <h1 className="lovitas-dashboard-title">Resort Command Center</h1>
          </div>
        </div>
      </div>

      <div className="lovitas-dashboard-body">
        {/* Stats Cards */}
        <div className="lovitas-stats-grid" style={{ marginBottom: '32px' }}>
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value">{stats.totalBookings}</div>
            <p className="lovitas-stat-label">Total Bookings</p>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-ocean)' }} />
          </div>
          <div className="lovitas-stat-card" style={{ position: 'relative' }}>
            <div className="lovitas-stat-value lovitas-stat-amber">{stats.pending}</div>
            {pendingCount > 0 && (
              <div style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '24px',
                height: '24px',
                background: 'var(--resort-accent)',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontSize: '12px',
                fontWeight: '700',
                animation: 'pulse 2s infinite'
              }}>
                🔔
              </div>
            )}
            <p className="lovitas-stat-label">Pending Review</p>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-gold)' }} />
          </div>
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value lovitas-stat-green">{stats.approved}</div>
            <p className="lovitas-stat-label">Confirmed</p>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-palm)' }} />
          </div>
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value lovitas-stat-blue">{stats.totalUsers}</div>
            <p className="lovitas-stat-label">Registered Guests</p>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-ocean-light)' }} />
          </div>
        </div>

        {/* Tabs */}
        <div className="lovitas-dashboard-tabs">
          {['bookings', 'users'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`lovitas-filter-tab ${activeTab === tab ? 'lovitas-filter-tab-active' : ''}`}
            >
              {tab === 'bookings' ? '📋 Bookings' : '👥 Guests'}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <>
            <div className="lovitas-dashboard-filters">
              <div className="lovitas-dashboard-filters-grid">
                <div>
                  <label className="lovitas-label">Status Filter</label>
                  <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="lovitas-date-input"
                  >
                    <option value="all">All Bookings</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div>
                  <label className="lovitas-label">Date Filter</label>
                  <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="lovitas-date-input"
                  />
                </div>
              </div>
            </div>

            {isLoading ? (
              <div className="lovitas-loading-center"><LoadingSpinner /></div>
            ) : filteredBookings.length > 0 ? (
              <div className="lovitas-bookings-list">
                {filteredBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onCancel={handleCancelBooking}
                    onApprove={handleApproveBooking}
                    onReject={handleRejectBooking}
                    isAdmin={true}
                  />
                ))}
              </div>
            ) : (
              <div className="lovitas-empty-state">
                <div className="lovitas-empty-icon">🏖</div>
                <h3 className="lovitas-empty-title">No bookings found</h3>
                <p className="lovitas-empty-desc">No bookings match your filter criteria.</p>
              </div>
            )}
          </>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <>
            {isLoading ? (
              <div className="lovitas-loading-center"><LoadingSpinner /></div>
            ) : (
              <div className="lovitas-dashboard-table">
                <div className="lovitas-dashboard-table-wrapper">
                  <table className="lovitas-dashboard-table-content">
                    <thead className="lovitas-dashboard-table-header">
                      <tr>
                        {['Guest Name', 'Email', 'Role', 'Joined'].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="lovitas-dashboard-table-row">
                          <td className="lovitas-dashboard-table-cell lovitas-dashboard-table-cell-name">
                            {user.displayName || 'N/A'}
                          </td>
                          <td className="lovitas-dashboard-table-cell lovitas-dashboard-table-cell-muted">
                            {user.email}
                          </td>
                          <td className="lovitas-dashboard-table-cell">
                            <span className={`lovitas-dashboard-table-badge ${user.role === 'admin' ? 'lovitas-dashboard-table-badge-admin' : 'lovitas-dashboard-table-badge-guest'}`}>
                              {user.role === 'admin' ? '🌿 Admin' : '🌊 Guest'}
                            </span>
                          </td>
                          <td className="lovitas-dashboard-table-cell lovitas-dashboard-table-cell-muted">
                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;