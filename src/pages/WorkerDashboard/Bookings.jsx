import React, { useEffect, useState } from 'react';
import { fetchWorkerBookings } from '../../api/workerAPI';
import '../../styles/WorkerBookings.css';

const Bookings = () => {
  const workerId = localStorage.getItem('userId');
  const [bookings, setBookings] = useState([]);

  const loadBookings = async () => {
    const data = await fetchWorkerBookings(workerId);
    setBookings(data);
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="worker-bookings-container">
      <h2>📌 My Bookings</h2>
      {bookings.length === 0 && <p>No bookings yet.</p>}
      {bookings.map((b) => (
        <div key={b._id} className="worker-booking-card">
          <p>💼 Job: {b.jobTitle}</p>
          <p>📍 Area: {b.area}</p>
          <p>💰 ₹{b.compensation}/day</p>
          <p>📅 Booked: {new Date(b.bookedAt).toLocaleDateString()}</p>
          <p>Client: {b.clientName}</p>
        </div>
      ))}
    </div>
  );
};

export default Bookings;
