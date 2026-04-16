import React from 'react';

// Booking Card Component
const BookingCard = ({
  booking,
  onCancel,
  onApprove,
  onReject,
  isAdmin = false,
}) => {
  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const statusIcons = {
    pending: '⏳',
    approved: '✓',
    rejected: '✕',
    cancelled: '—',
  };

  const getStatusClass = (status) => {
    return `lovitas-booking-status-badge lovitas-booking-status-${status}`;
  };

  return (
    <div className="lovitas-booking-list-item">
      <div className="lovitas-booking-list-item-header">
        <div>
          <h3 className="lovitas-booking-list-item-title">{booking.service}</h3>
          <p className="lovitas-booking-list-item-user">{booking.userName || booking.userEmail}</p>
        </div>
        <span className={getStatusClass(booking.status)}>
          {statusIcons[booking.status]} {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
        </span>
      </div>

      <div className="lovitas-booking-list-item-details">
        <div className="lovitas-booking-detail-group">
          <span className="lovitas-booking-detail-label">Date</span>
          <span className="lovitas-booking-detail-value">{formatDate(booking.date)}</span>
        </div>
        <div className="lovitas-booking-detail-group">
          <span className="lovitas-booking-detail-label">Time</span>
          <span className="lovitas-booking-detail-value">{booking.time}</span>
        </div>
        {booking.guests && (
          <div className="lovitas-booking-detail-group">
            <span className="lovitas-booking-detail-label">Guests</span>
            <span className="lovitas-booking-detail-value">{booking.guests}</span>
          </div>
        )}
        {booking.notes && (
          <div className="lovitas-booking-detail-group" style={{ gridColumn: 'span 2' }}>
            <span className="lovitas-booking-detail-label">Notes</span>
            <span className="lovitas-booking-detail-value">{booking.notes}</span>
          </div>
        )}
      </div>

      <div className="lovitas-booking-list-item-actions">
        {!isAdmin && booking.status !== 'cancelled' && (
          <button
            onClick={() => onCancel(booking.id)}
            className="lovitas-booking-action-btn lovitas-booking-action-cancel"
          >
            Cancel
          </button>
        )}

        {isAdmin && booking.status === 'pending' && (
          <>
            <button
              onClick={() => onApprove(booking.id)}
              className="lovitas-booking-action-btn lovitas-booking-action-approve"
            >
              Approve
            </button>
            <button
              onClick={() => onReject(booking.id)}
              className="lovitas-booking-action-btn lovitas-booking-action-reject"
            >
              Reject
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
