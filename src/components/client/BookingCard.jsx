import React from 'react';
import '../../styles/ClientBookingCard.css';

const BookingCard = ({ booking }) => {
  const { worker, scheduledDate, timeSlot, source } = booking;

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="client-booking-card">
      <div className="booking-card-header">
        <h3>{worker?.name || 'Unnamed Worker'}</h3>
        <span className={`badge ${source === 'direct' ? 'direct' : 'application'}`}>
          {source === 'direct' ? 'Direct Booking' : 'Job-based Booking'}
        </span>
      </div>

      <div className="booking-details">
        <p>
          <strong>Date:</strong> {formatDate(scheduledDate)}
        </p>
        <p>
          <strong>Time Slot:</strong> {timeSlot}
        </p>
      </div>
    </div>
  );
};

export default BookingCard;
