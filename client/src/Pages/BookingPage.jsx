import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './BookingPage.css';

const BookingPage = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [eventTitle, setEventTitle] = useState('Loading Event...');
  const [eventPrice, setEventPrice] = useState(0);
  const [bookingData, setBookingData] = useState({ name: '', email: '', phone: '' });
  const [paymentData, setPaymentData] = useState({ cardNumber: '', expiry: '', cvv: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (location.state) {
      if (location.state.eventTitle) setEventTitle(location.state.eventTitle);
      if (location.state.eventPrice) setEventPrice(location.state.eventPrice);
    } else {
      setEventTitle('Event Ticket');
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('Processing Payment...');

    // Simulate mock payment processing delay
    if (eventPrice > 0) {
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    const transactionId = eventPrice > 0 ? `TXN${Math.floor(Math.random() * 1000000000)}` : '';
    const paymentStatus = eventPrice > 0 ? 'Paid' : 'Pending';

    setStatus('Booking...');

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: eventId,
          eventTitle: eventTitle,
          name: bookingData.name,
          email: bookingData.email,
          phone: bookingData.phone,
          paymentStatus: paymentStatus,
          paymentAmount: eventPrice,
          transactionId: transactionId
        })
      });

      if (response.ok) {
        setStatus('Booking Request Sent Successfully! Redirecting...');
        // Wait 2 seconds then go back to home page
        setTimeout(() => {
          navigate('/');
        }, 2000);
      } else {
        const result = await response.json();
        setStatus(`Error: ${result.message}`);
        setLoading(false);
      }
    } catch (error) {
      setStatus('Failed to send booking request.');
      setLoading(false);
    }
  };

  return (
    <div className="booking-page-container">
      <div className="booking-card">
        <button className="back-btn" onClick={() => navigate(-1)}>
          &larr; Back to Events
        </button>
        
        <div className="booking-header">
          <h1>Secure Your Spot</h1>
          <p className="event-name-display">{eventTitle}</p>
        </div>

        <form className="booking-form-full" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              required 
              value={bookingData.name} 
              onChange={(e) => setBookingData({...bookingData, name: e.target.value})} 
              placeholder="Name..."
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              required 
              value={bookingData.email} 
              onChange={(e) => setBookingData({...bookingData, email: e.target.value})} 
              placeholder="email@example.com"
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input 
              type="tel" 
              required 
              value={bookingData.phone} 
              onChange={(e) => setBookingData({...bookingData, phone: e.target.value})} 
              placeholder="+91 12345 67890"
            />
          </div>

          {eventPrice > 0 && (
            <div className="payment-section">
              <h3 className="payment-title">Payment Details</h3>
              <p className="payment-amount">Total Amount: <strong> ₹ {eventPrice}</strong></p>
              
              <div className="form-group">
                <label>Card Number</label>
                <input 
                  type="text" 
                  required 
                  value={paymentData.cardNumber} 
                  onChange={(e) => setPaymentData({...paymentData, cardNumber: e.target.value})} 
                  placeholder="XXXX XXXX XXXX XXXX"
                  maxLength="16"
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input 
                    type="text" 
                    required 
                    value={paymentData.expiry} 
                    onChange={(e) => setPaymentData({...paymentData, expiry: e.target.value})} 
                    placeholder="MM/YY"
                    maxLength="5"
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input 
                    type="password" 
                    required 
                    value={paymentData.cvv} 
                    onChange={(e) => setPaymentData({...paymentData, cvv: e.target.value})} 
                    placeholder="123"
                    maxLength="3"
                  />
                </div>
              </div>
            </div>
          )}

          {status && (
            <div className={`status-alert ${status.includes('Error') || status.includes('Failed') ? 'error' : 'success'}`}>
              {status}
            </div>
          )}

          <button 
            type="submit" 
            className="submit-booking-btn"
            disabled={loading}
          >
            {loading ? 'Processing...' : eventPrice > 0 ? `Pay ₹ ${eventPrice} & Book` : 'Confirm Booking Request'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingPage;
