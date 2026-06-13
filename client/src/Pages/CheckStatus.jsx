import React, { useState } from 'react';
import './CheckStatus.css';

const CheckStatus = () => {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/search/${encodeURIComponent(email)}`);
      if (response.ok) {
        const data = await response.json();
        setBookings(data);
        setHasSearched(true);
      } else {
        const errData = await response.json();
        setError(errData.message || 'Failed to fetch bookings');
      }
    } catch (err) {
      setError('Server error. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="status-page-container">
      <div className="status-content">
        <div className="status-header">
          <h1>Track Your Booking</h1>
          <p>Enter the email address you used during booking to check if the admin has approved your ticket.</p>
        </div>

        <div className="status-search-card">
          <form onSubmit={handleSearch} className="status-search-form">
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="status-email-input"
            />
            <button type="submit" className="status-search-btn" disabled={loading}>
              {loading ? 'Searching...' : 'Check Status'}
            </button>
          </form>
          {error && <p className="status-error-msg">{error}</p>}
        </div>

        {hasSearched && (
          <div className="status-results-container">
            <h2 className="results-title">Your Bookings</h2>
            
            {bookings.length === 0 ? (
              <div className="no-bookings-found">
                <div className="icon">📭</div>
                <h3>No bookings found</h3>
                <p>We couldn't find any booking requests associated with <strong>{email}</strong>.</p>
              </div>
            ) : (
              <div className="bookings-grid">
                {bookings.map(booking => (
                  <div key={booking._id} className="booking-status-card">
                    <div className="card-top">
                      <h3 className="event-title">{booking.eventTitle}</h3>
                      <span className={`status-pill ${booking.status.toLowerCase().replace(' ', '-')}`}>
                        {booking.status === 'Approved' && '✅ '}
                        {booking.status === 'Rejected' && '❌ '}
                        {booking.status === 'Pending' && '⏳ '}
                        {booking.status === 'Under Process' && '🔄 '}
                        {booking.status}
                      </span>
                    </div>
                    <div className="card-bottom">
                      <div className="detail-item">
                        <span className="label">Applied On:</span>
                        <span className="value">{new Date(booking.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="detail-item">
                        <span className="label">Applicant Name:</span>
                        <span className="value">{booking.name}</span>
                      </div>
                    </div>
                    
                    {booking.status === 'Approved' && (
                      <div className="success-message-box">
                        Congratulations! Your ticket is confirmed. Please show this screen at the entrance.
                      </div>
                    )}
                    {booking.status === 'Rejected' && (
                      <div className="error-message-box">
                        Unfortunately, your request could not be accommodated at this time.
                      </div>
                    )}
                    {booking.status === 'Pending' && (
                      <div className="pending-message-box">
                        Your request is under review by the admin. Please check back later.
                      </div>
                    )}
                    {booking.status === 'Under Process' && (
                      <div className="process-message-box">
                        Your request is currently on hold / under process. We will get back to you shortly.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckStatus;
