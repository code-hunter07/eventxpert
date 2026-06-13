import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending message...');
    
    try {
      const response = await fetch('http://localhost:5000/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('Message sent successfully! We will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const result = await response.json();
        setStatus(`Error: ${result.message}`);
      }
    } catch (err) {
      setStatus('Failed to send message. Make sure the server is running.');
    }
  };

  return (
    <section id="contact" className="contact-page">
      <div className="contact-container">
        
        <div className="contact-header">
          <h1 className="contact-title">Get in <span>Touch</span></h1>
          <p className="contact-subtitle">Have a question or want to work together? Drop us a message!</p>
        </div>

        <div className="contact-grid">
          
          {/* Contact Info Sidebar */}
          <div className="contact-info-card">
            <h2>Contact Information</h2>
            <p>Fill up the form and our Team will get back to you within 24 hours.</p>
            
            <div className="info-item">
              <span className="info-icon"> <img src="location.png" alt="" /> </span>
              <div>
                <strong>Location</strong>
                <p>Ahmedabad, Gujarat</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <strong>Phone</strong>
                <p>+91 12345 67890</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <strong>Email</strong>
                <p>support@eventxport.com</p>
              </div>
            </div>

            <div className="social-links">
              <div className="social-circle">in</div>
              <div className="social-circle">tw</div>
              <div className="social-circle">fb</div>
              <div className="social-circle">ig</div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit}>
              
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="name@example.com" value={formData.email} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="How can we help you?" value={formData.subject} onChange={handleChange} required />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows="5" placeholder="Write your message here..." value={formData.message} onChange={handleChange} required></textarea>
              </div>

              {status && (
                <div className={`status-msg ${status.includes('successfully') ? 'success' : 'loading'}`}>
                  {status}
                </div>
              )}

              <button type="submit" className="contact-btn">Send Message</button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
