// src/components/client/BookingModal.jsx
import React, { useState } from "react";
import { createBooking } from "../../api/clientAPI";
import "../../styles/BookingModal.css";

const BookingModal = ({ worker, onClose, onBookingSuccess }) => {
  const [scheduledDate, setScheduledDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("Morning");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await createBooking({
        worker: worker._id,
        scheduledDate,
        timeSlot,
        source: "direct",
      });
      onBookingSuccess();
    } catch (err) {
      setError("Failed to create booking.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="text-xl font-bold mb-2">Book {worker.name}</h2>

        <form onSubmit={handleBooking}>
          <div className="form-group">
            <label>Scheduled Date</label>
            <input
              type="date"
              required
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Time Slot</label>
            <select value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
            </select>
          </div>

          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}

          <div className="modal-actions">
            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? "Booking..." : "Confirm Booking"}
            </button>
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
