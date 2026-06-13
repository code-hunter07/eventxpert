import React, { useState, useEffect, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './AdminPanel.css';

const AdminPanel = () => {
  const { user } = useContext(AuthContext);

  const [events, setEvents] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    price: ''
  });
  const [image, setImage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState('');
  const [activeTab, setActiveTab] = useState('events');

  useEffect(() => {
    fetchEvents();
    fetchInquiries();
    fetchBookings();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/events');
      if (response.ok) {
        const data = await response.json();
        setEvents(data);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
    }
  };

  const fetchInquiries = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/inquiries');
      if (response.ok) {
        const data = await response.json();
        setInquiries(data);
      }
    } catch (err) {
      console.error('Error fetching inquiries:', err);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/bookings');
      if (response.ok) {
        const data = await response.json();
        setBookings(data);
      }
    } catch (err) {
      console.error('Error fetching bookings:', err);
    }
  };

  const exportToCSV = () => {
    if (inquiries.length === 0) {
      alert('No inquiries to export');
      return;
    }

    // CSV Headers
    let csvContent = "Date,Name,Email,Subject,Message\n";

    // Add rows
    inquiries.forEach(inq => {
      // Escape quotes and format as CSV
      const date = new Date(inq.createdAt).toLocaleDateString();
      const name = `"${inq.name.replace(/"/g, '""')}"`;
      const email = `"${inq.email.replace(/"/g, '""')}"`;
      const subject = `"${inq.subject.replace(/"/g, '""')}"`;
      const message = `"${inq.message.replace(/"/g, '""')}"`;
      
      csvContent += `${date},${name},${email},${subject},${message}\n`;
    });

    // Create a blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportBookingsToCSV = () => {
    if (bookings.length === 0) {
      alert('No bookings to export');
      return;
    }

    // CSV Headers
    let csvContent = "Date Applied,Event Name,Applicant Name,Email,Phone,Booking Status,Payment Amount,Payment Status,Transaction ID\n";

    // Add rows
    bookings.forEach(booking => {
      const date = new Date(booking.createdAt).toLocaleDateString();
      const eventName = `"${booking.eventTitle.replace(/"/g, '""')}"`;
      const name = `"${booking.name.replace(/"/g, '""')}"`;
      const email = `"${booking.email.replace(/"/g, '""')}"`;
      const phone = `"${booking.phone.replace(/"/g, '""')}"`;
      const status = booking.status;
      const paymentAmount = booking.paymentAmount || 0;
      const paymentStatus = booking.paymentStatus || 'Pending';
      const txnId = `"${(booking.transactionId || '').replace(/"/g, '""')}"`;
      
      csvContent += `${date},${eventName},${name},${email},${phone},${status},${paymentAmount},${paymentStatus},${txnId}\n`;
    });

    // Create a blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `bookings_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Protect Route: Only allow Admins
  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleFileChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(editingId ? 'Updating...' : 'Uploading...');

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('date', formData.date);
    data.append('location', formData.location);
    data.append('price', formData.price);
    if (user && user._id) {
      data.append('createdBy', user._id);
    } else if (user && user.id) {
      data.append('createdBy', user.id);
    }
    if (image) {
      data.append('image', image);
    }

    try {
      const url = editingId
        ? `http://localhost:5000/api/events/${editingId}`
        : 'http://localhost:5000/api/events';

      const method = editingId ? 'PUT' : 'POST';

      const response = await fetch(url, {
        method,
        body: data
      });

      if (response.ok) {
        setStatus(editingId ? 'Event Updated Successfully!' : 'Event Created Successfully!');
        resetForm(e);
        fetchEvents();
      } else {
        const result = await response.json();
        setStatus(`Error: ${result.message}`);
      }
    } catch (err) {
      setStatus('Server error. Make sure the backend is running.');
    }
  };

  const resetForm = (e) => {
    setFormData({ title: '', description: '', date: '', location: '', price: '' });
    setImage(null);
    setEditingId(null);
    if (e && e.target) {
      // Clear file input if event is passed
      const fileInput = e.target.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
    }
  };

  const handleEdit = (event) => {
    setEditingId(event._id);
    // Format date for the date input (YYYY-MM-DD)
    const formattedDate = new Date(event.date).toISOString().split('T')[0];

    setFormData({
      title: event.title,
      description: event.description,
      date: formattedDate,
      location: event.location,
      price: event.price
    });
    setImage(null);
    setStatus('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    try {
      const response = await fetch(`http://localhost:5000/api/events/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        setStatus('Event deleted successfully.');
        fetchEvents();
        if (editingId === id) {
          resetForm();
        }
      } else {
        setStatus('Failed to delete event.');
      }
    } catch (err) {
      setStatus('Server error while deleting.');
    }
  };

  const handleDeleteInquiry = async (id) => {
    if (!window.confirm('Are you sure you want to delete this inquiry?')) return;
    try {
      const response = await fetch(`http://localhost:5000/api/inquiries/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchInquiries();
      }
    } catch (err) {
      console.error('Error deleting inquiry:', err);
    }
  };

  const handleUpdateBookingStatus = async (id, status) => {
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (response.ok) {
        fetchBookings();
      }
    } catch (err) {
      console.error('Error updating booking:', err);
    }
  };

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-container">
        <div className="admin-header">
          <h1 className="admin-title">Admin Dashboard</h1>
          <p className="admin-subtitle">Manage your platform's events and user inquiries professionally.</p>
        </div>

        {/* Tab Navigation */}
        <div className="admin-tabs">
          <button 
            className={`admin-tab ${activeTab === 'events' ? 'active' : ''}`}
            onClick={() => setActiveTab('events')}
          >
            🗓️ Manage Events
          </button>
          <button 
            className={`admin-tab ${activeTab === 'bookings' ? 'active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            🎟️ Event Bookings
            {bookings.filter(b => b.status === 'Pending').length > 0 && (
              <span className="tab-badge">{bookings.filter(b => b.status === 'Pending').length}</span>
            )}
          </button>
          <button 
            className={`admin-tab ${activeTab === 'inquiries' ? 'active' : ''}`}
            onClick={() => setActiveTab('inquiries')}
          >
            ✉️ User Inquiries
            {inquiries.length > 0 && <span className="tab-badge">{inquiries.length}</span>}
          </button>
        </div>

        {/* Events Tab Content */}
        {activeTab === 'events' && (
          <div className="tab-content fade-in">
            <div className="admin-card form-card">
              <div className="card-header">
                <h2>{editingId ? '✏️ Update Event' : '✨ Create New Event ✨'}</h2>
                <p>Fill out the details below to publish an event to the homepage.</p>
              </div>
              <form onSubmit={handleSubmit} className="admin-form" encType="multipart/form-data">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="title">Event Title</label>
                    <input type="text" id="title" placeholder="E.g. Summer Music Festival" value={formData.title} onChange={handleChange} required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="location">Event Location</label>
                    <input type="text" id="location" placeholder="E.g. Ahmedabad , Gujarat." value={formData.location} onChange={handleChange} required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="date">Event Date</label>
                    <input type="date" id="date" value={formData.date} onChange={handleChange} required />
                  </div>

                  <div className="form-group">
                    <label htmlFor="price">Ticket Price (₹)</label>
                    <input type="number" id="price" min="0" placeholder="0 for free" value={formData.price} onChange={handleChange} required />
                  </div>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="description">Event Description</label>
                  <textarea id="description" rows="4" placeholder="Describe the event..." value={formData.description} onChange={handleChange} required></textarea>
                </div>

                <div className="form-group full-width">
                  <label htmlFor="image">Event Cover Photo {editingId && '(Leave blank to keep current)'}</label>
                  <div className="file-input-wrapper">
                    <input type="file" id="image" accept="image/*" onChange={handleFileChange} className="file-input" />
                  </div>
                </div>

                {status && (
                  <div className={`status-message ${status.includes('Error') || status.includes('Failed') ? 'error' : 'success'}`}>
                    {status}
                  </div>
                )}

                <div className="form-actions">
                  <button
                    type="submit"
                    className="admin-btn primary-btn"
                    disabled={!formData.title.trim() || !formData.description.trim() || !formData.date || !formData.location.trim() || formData.price === ''}
                  >
                    {editingId ? 'Update Event' : 'Publish Event'}
                  </button>
                  {editingId && (
                    <button type="button" className="admin-btn secondary-btn" onClick={() => resetForm()}>Cancel Edit</button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-card list-card mt-8">
              <div className="admin-events-header">
                <div className="header-text">
                  <h2>📋 Existing Events</h2>
                  <p>Manage all your currently published events here.</p>
                </div>
                <div className="search-box">
                  <span className="search-icon">🔍</span>
                  <input 
                    type="text" 
                    placeholder="Search events..." 
                    className="admin-search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              {filteredEvents.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📭</div>
                  <p>{events.length === 0 ? 'No events found. Start creating above!' : 'No events match your search query.'}</p>
                </div>
              ) : (
                <div className="events-table-wrapper">
                  <table className="modern-table">
                    <thead>
                      <tr>
                        <th>Title</th>
                        <th>Date</th>
                        <th>Location</th>
                        <th>Price</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredEvents.map(event => (
                        <tr key={event._id}>
                          <td className="font-medium text-white">{event.title}</td>
                          <td>{new Date(event.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          <td>{event.location}</td>
                          <td>
                            <span className="price-badge"> ₹ {event.price}</span>
                          </td>
                          <td className="action-cells">
                            <button className="action-btn edit" onClick={() => handleEdit(event)}>✏️ Edit</button>
                            <button className="action-btn delete" onClick={() => handleDelete(event._id)}>🗑️ Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bookings Tab Content */}
        {activeTab === 'bookings' && (
          <div className="tab-content fade-in">
            <div className="admin-card list-card">
              <div className="admin-events-header">
                <div className="header-text">
                  <h2>🎟️ Event Bookings</h2>
                  <p>Manage and approve user ticket bookings.</p>
                </div>
                <button onClick={exportBookingsToCSV} className="admin-btn export-btn">
                  <span>📊</span> Export Bookings CSV
                </button>
              </div>
              
              {bookings.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">🎫</div>
                  <p>No bookings have been made yet.</p>
                </div>
              ) : (
                <div className="events-table-wrapper">
                  <table className="modern-table">
                    <thead>
                      <tr>
                        <th>Date Applied</th>
                        <th>Event Name</th>
                        <th>Applicant Details</th>
                        <th>Payment Info</th>
                        <th>Status</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map(booking => (
                        <tr key={booking._id}>
                          <td className="whitespace-nowrap">{new Date(booking.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          <td className="font-medium">{booking.eventTitle}</td>
                          <td>
                            <div className="user-info">
                              <span className="user-name">{booking.name}</span>
                              <span className="user-email">{booking.email}</span>
                              <span className="user-phone">{booking.phone}</span>
                            </div>
                          </td>
                          <td>
                            {booking.paymentAmount > 0 ? (
                              <div className="payment-info">
                                <div><strong>${booking.paymentAmount}</strong> - <span className={`payment-status ${booking.paymentStatus === 'Paid' ? 'paid' : 'pending'}`}>{booking.paymentStatus || 'Pending'}</span></div>
                                {booking.transactionId && <div className="txn-id" style={{fontSize: '0.8rem', color: '#94a3b8'}}>{booking.transactionId}</div>}
                              </div>
                            ) : (
                              <span style={{color: '#94a3b8'}}>Free Event</span>
                            )}
                          </td>
                          <td>
                            <span className={`status-badge ${booking.status.toLowerCase().replace(' ', '-')}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="action-cells">
                            {booking.status !== 'Approved' && (
                              <button className="action-btn approve" onClick={() => handleUpdateBookingStatus(booking._id, 'Approved')}>✅ Approve</button>
                            )}
                            {booking.status !== 'Rejected' && (
                              <button className="action-btn reject" onClick={() => handleUpdateBookingStatus(booking._id, 'Rejected')}>❌ Reject</button>
                            )}
                            {booking.status !== 'Under Process' && (
                              <button className="action-btn process" onClick={() => handleUpdateBookingStatus(booking._id, 'Under Process')}>⏳ On Hold</button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Inquiries Tab Content */}
        {activeTab === 'inquiries' && (
          <div className="tab-content fade-in">
            <div className="admin-card list-card">
              <div className="admin-events-header">
                <div className="header-text">
                  <h2>📨 User Inquiries</h2>
                  <p>View and manage messages sent from the contact form.</p>
                </div>
                <button onClick={exportToCSV} className="admin-btn export-btn">
                  <span>📊</span> Export CSV
                </button>
              </div>
              
              {inquiries.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">📬</div>
                  <p>Your inbox is empty. No inquiries received yet.</p>
                </div>
              ) : (
                <div className="events-table-wrapper">
                  <table className="modern-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Sender</th>
                        <th>Subject</th>
                        <th>Message</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inquiries.map(inq => (
                        <tr key={inq._id}>
                          <td className="whitespace-nowrap">{new Date(inq.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                          <td>
                            <div className="user-info">
                              <span className="user-name">{inq.name}</span>
                              <span className="user-email">{inq.email}</span>
                            </div>
                          </td>
                          <td className="font-medium">{inq.subject}</td>
                          <td>
                            <div className="message-preview" title={inq.message}>
                              {inq.message}
                            </div>
                          </td>
                          <td className="action-cells">
                            <button className="action-btn delete" onClick={() => handleDeleteInquiry(inq._id)}>🗑️ Delete</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminPanel;
