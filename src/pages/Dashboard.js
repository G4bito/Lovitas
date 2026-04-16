import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import LoadingSpinner from '../components/LoadingSpinner';
import BookingCard from '../components/BookingCard';
import { getUserBookings, cancelBooking } from '../services/bookingService';

const FILTERS = ['all', 'upcoming', 'past', 'approved', 'pending', 'cancelled'];

const Dashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const { currentUser } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setIsLoading(true);
        const userBookings = await getUserBookings(currentUser.uid);
        setBookings(userBookings);
      } catch (error) {
        showToast(error.message || 'Failed to load bookings', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    if (currentUser) fetchBookings();
  }, [currentUser, showToast]);

  const getFilteredBookings = () => {
    const now = new Date();
    return bookings.filter((booking) => {
      if (filter === 'upcoming') return new Date(booking.date) >= now && booking.status !== 'cancelled';
      if (filter === 'past') return new Date(booking.date) < now && booking.status !== 'cancelled';
      if (['approved', 'cancelled', 'pending'].includes(filter)) return booking.status === filter;
      return true;
    });
  };

  const handleCancelBooking = async (bookingId) => {
    const confirmed = window.confirm('Are you sure you want to cancel this booking?');
    if (!confirmed) return;
    try {
      await cancelBooking(bookingId);
      setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b)));
      showToast('Booking cancelled successfully', 'success');
    } catch (error) {
      showToast(error.message || 'Failed to cancel booking', 'error');
    }
  };

  const filteredBookings = getFilteredBookings();
  const now = new Date();
  const stats = {
    total: bookings.length,
    upcoming: bookings.filter((b) => new Date(b.date) >= now && b.status !== 'cancelled').length,
    approved: bookings.filter((b) => b.status === 'approved').length,
    pending: bookings.filter((b) => b.status === 'pending').length,
  };

  const firstName = currentUser?.displayName?.split(' ')[0] || 'Guest';

  return (
    <div className="lovitas-dashboard">
      {/* Header */}
      <div className="lovitas-dashboard-header">
        <div className="lovitas-dashboard-header-inner">
          <div>
            <p className="lovitas-dashboard-greeting">🌴 Welcome back</p>
            <h1 className="lovitas-dashboard-title">Hello, {firstName}!</h1>
          </div>
          <Link to="/booking" className="lovitas-primary-btn lovitas-dashboard-new-btn">
            🏖 New Booking
          </Link>
        </div>
      </div>

      <div className="lovitas-dashboard-body">
        {/* Stats */}
        <div className="lovitas-stats-grid">
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value">{stats.total}</div>
            <div className="lovitas-stat-label">Total Visits</div>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-ocean)' }} />
          </div>
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value lovitas-stat-blue">{stats.upcoming}</div>
            <div className="lovitas-stat-label">Upcoming</div>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-ocean-light)' }} />
          </div>
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value lovitas-stat-green">{stats.approved}</div>
            <div className="lovitas-stat-label">Confirmed</div>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-palm)' }} />
          </div>
          <div className="lovitas-stat-card">
            <div className="lovitas-stat-value lovitas-stat-amber">{stats.pending}</div>
            <div className="lovitas-stat-label">Pending</div>
            <div className="lovitas-stat-bar" style={{ background: 'var(--resort-gold)' }} />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="lovitas-filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`lovitas-filter-tab ${filter === f ? 'lovitas-filter-tab-active' : ''}`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {isLoading ? (
          <div className="lovitas-loading-center">
            <LoadingSpinner />
          </div>
        ) : filteredBookings.length > 0 ? (
          <div className="lovitas-bookings-list">
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onCancel={handleCancelBooking}
              />
            ))}
          </div>
        ) : (
          <div className="lovitas-empty-state">
            <div className="lovitas-empty-icon">🏖</div>
            <h3 className="lovitas-empty-title">No bookings yet</h3>
            <p className="lovitas-empty-desc">
              Ready for a resort getaway? Book your first visit to Lovitas!
            </p>
            <Link to="/booking" className="lovitas-primary-btn">
              🌴 Book Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;