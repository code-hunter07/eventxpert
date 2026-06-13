import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import About from './About';
import Contact from './Contact';
import './Home.css';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/events');
        const data = await response.json();
        if (response.ok) {
          setEvents(data);
        }
      } catch (err) {
        console.error('Error fetching events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Handle smooth scroll if url has a hash
  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  // Helper to format the image URL from the backend
  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `http://localhost:5000${path}`;
  };

  const filteredEvents = events.filter(event => 
    event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    event.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleBookNowClick = (event) => {
    // Navigate to the booking page and pass the event title and price in state
    navigate(`/book/${event._id}`, { state: { eventTitle: event.title, eventPrice: event.price } });
  };

  return (
    <main style={{ minHeight: '100vh', position: 'relative' , paddingTop: '50px'}}>

      {/* Premium Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <span className="hero-badge"> The #1 Platform for Experiences</span>
          <h1 className="hero-title">
            Discover & Book <br />
            <span className="gradient-text">Amazing Events</span>
          </h1>
          <p className="hero-description">
            Explore our handpicked events from electrifying concerts to insightful tech conferences. Secure your tickets in seconds.
          </p>
          <div className="hero-buttons">
            <a href="#events" className="btn-primary">Explore Events</a>
            <a href="#about" className="btn-secondary">Learn More</a>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        {loading ? (
          <div style={{ color: '#94a3b8', fontSize: '1.2rem', marginTop: '3rem' }}>Loading events...</div>
        ) : events.length === 0 ? (
          <div style={{ color: '#94a3b8', fontSize: '1.2rem', marginTop: '3rem' }}>No events found. Admins can add some!</div>
        ) : (
          <div id="events" style={{ paddingTop: '80px', scrollMarginTop: '50px', marginBottom: '80px' }}>
            <div className="section-header">
              <h2 className="section-title">Upcoming Events</h2>
              <div className="section-line"></div>
            </div>
            
            <div className="search-container">
              <input 
                type="text" 
                placeholder="Search events by title, description or location..." 
                className="home-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {filteredEvents.length === 0 ? (
              <div style={{ color: '#94a3b8', fontSize: '1.2rem', marginTop: '2rem', textAlign: 'center' }}>No events match your search.</div>
            ) : (
              <div className="events-grid">
                {filteredEvents.map((event) => (
                  <div key={event._id} className="event-card">
                    <div className="event-image-wrapper">
                      <div className="event-price-badge">₹{event.price || 'Free'}</div>
                      {event.image ? (
                        <img src={getImageUrl(event.image)} alt={event.title} className="event-image" />
                      ) : (
                        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>No Image</div>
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
                          <span> <img src="location.png" alt="" /> </span> {event.location}
                        </div>
                        <button className="book-btn" onClick={() => handleBookNowClick(event)}>Book Now</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <About />
      <Contact />

    </main>
  );
};

export default Home;
