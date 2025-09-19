import React, { useEffect, useState } from 'react';
import { fetchClientBookings } from '../../api/clientAPI';
import BookingCard from '../../components/client/BookingCard';
import '../../styles/ClientBookings.css';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getBookings = async () => {
      try {
        // const data = await fetchClientBookings();
        // setBookings(data);
        const response = await fetchClientBookings();
        setBookings(response.data);

      } catch (error) {
        console.error('Error fetching bookings:', error);
      } finally {
        setLoading(false);
      }
    };
    getBookings();
  }, []);

  return (
    <div className="client-bookings-container">
      <h2 className="bookings-heading">📅 My Bookings</h2>
      {loading ? (
        <p className="bookings-loading">Loading bookings...</p>
      ) : bookings.length === 0 ? (
        <p className="bookings-empty">No bookings yet. Start booking workers!</p>
      ) : (
        <div className="bookings-grid">
          {bookings.map((booking) => (
            <BookingCard key={booking._id} booking={booking} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookings;
