import React, { useState, useEffect } from 'react';
import './Events.css';
import '../Pages/Home.css'; // Re-use event card styles

const Events = () => {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/events');
        const data = await response.json();
        if (response.ok) {
          setEvents(data);
          setFilteredEvents(data);
        }
      } catch (err) {
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Handle Search
  useEffect(() => {
    const results = events.filter(event =>
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEvents(results);
  }, [searchTerm, events]);

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `http://localhost:5000${path}`;
  };

  return (
    <div className="events-page">
      <div className="events-container">
        
        <div className="events-header">
          <h1 className="events-title">All <span>Events</span></h1>
          <p className="events-subtitle">Browse through all our Upcoming Events and find your next adventure.</p>
          
          <div className="search-bar-container">
            <input 
              type="text" 
              placeholder="Search by event name or location..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>

        {loading ? (
          <div className="status-text">Loading events...</div>
        ) : filteredEvents.length === 0 ? (
          <div className="status-text">No events found matching your search.</div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((event) => (
              <div key={event._id} className="event-card">
                <div className="event-image-wrapper">
                  <div className="event-price-badge">${event.price || 'Free'}</div>
                  {event.image ? (
                    <img src={getImageUrl(event.image)} alt={event.title} className="event-image" />
                  ) : (
                    <div className="no-image">No Image</div>
                  )}
                </div>
                <div className="event-content">
                  <span className="event-date">
                    {new Date(event.date).toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })}
                  </span>
                  <h3 className="event-title">{event.title}</h3>
                  <p className="event-description">
                    {event.description}
                  </p>
                  <div className="event-footer">
                    <div className="event-location">
                      <span>📍</span> {event.location}
                    </div>
                    <button className="book-btn">Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Events;
