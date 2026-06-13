import React, { useState } from 'react';
import './Footer.css';

// ============================
// Modal Content Data
// ============================
const MODAL_CONTENT = {
  pricing: {
    title: '💳 Pricing Plans',
    content: (
      <div>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '1.5rem' }}>
          Choose the plan that fits your event needs.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[
            { name: 'Free', price: '₹0', features: ['Browse all events', 'Book up to 2 events/month', 'Email support'], color: '#6366f1' },
            { name: 'Pro', price: '₹499/mo', features: ['Unlimited bookings', 'Priority support', 'Early access to events', 'Exclusive discounts'], color: '#8b5cf6', popular: true },
            { name: 'Enterprise', price: 'Custom', features: ['Custom event management', 'Dedicated account manager', 'API access', 'Bulk booking'], color: '#ec4899' },
          ].map((plan) => (
            <div key={plan.name} style={{
              border: `1px solid ${plan.popular ? plan.color : 'rgba(255,255,255,0.1)'}`,
              borderRadius: '12px', padding: '1.25rem',
              background: plan.popular ? `${plan.color}15` : 'rgba(255,255,255,0.03)',
              position: 'relative'
            }}>
              {plan.popular && (
                <span style={{
                  position: 'absolute', top: '-10px', right: '16px',
                  background: plan.color, color: 'white',
                  fontSize: '0.7rem', fontWeight: 'bold', padding: '2px 10px',
                  borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '1px'
                }}>Most Popular</span>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontWeight: '700', fontSize: '1.1rem', color: 'white' }}>{plan.name}</span>
                <span style={{ fontWeight: '700', color: plan.color, fontSize: '1.1rem' }}>{plan.price}</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {plan.features.map(f => (
                  <li key={f} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', padding: '3px 0' }}>
                    <span style={{ color: plan.color, marginRight: '8px' }}>✓</span>{f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    )
  },

  faq: {
    title: '❓ Frequently Asked Questions',
    content: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {[
          { q: 'How do I book an event?', a: 'Browse the Events section, click on any event you like, and hit the "Book Now" button. You need to be logged in to complete a booking.' },
          { q: 'Can I cancel my booking?', a: 'Yes, you can cancel up to 48 hours before the event. Go to "Check Status", find your booking, and use the cancel option.' },
          { q: 'How do I check my booking status?', a: 'Click on "Check Status" in the navigation bar and enter your booking reference number or email address.' },
          { q: 'Is my payment information secure?', a: 'Absolutely. We use industry-standard encryption and never store your full payment details on our servers.' },
          { q: 'Can I book for multiple people?', a: 'Yes! When booking, you can specify the number of attendees. Group discounts may apply for 5+ people.' },
        ].map(({ q, a }, i) => (
          <div key={i} style={{
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            paddingBottom: '1rem'
          }}>
            <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.4rem', fontSize: '0.95rem' }}>{q}</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: '1.6', margin: 0 }}>{a}</p>
          </div>
        ))}
      </div>
    )
  },

  terms: {
    title: '📄 Terms of Service',
    content: (
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: '1.8' }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginBottom: '1rem' }}>Last updated: June 2025</p>
        {[
          { heading: '1. Acceptance of Terms', text: 'By accessing or using EventXpert, you agree to be bound by these Terms of Service. If you do not agree, please do not use our platform.' },
          { heading: '2. User Accounts', text: 'You are responsible for maintaining the confidentiality of your account credentials. Any activity under your account is your responsibility. Please notify us immediately of any unauthorized use.' },
          { heading: '3. Bookings & Payments', text: 'All bookings are subject to availability. Prices are displayed in INR and are inclusive of applicable taxes. Payment must be completed at the time of booking.' },
          { heading: '4. Cancellation Policy', text: 'Cancellations made 48+ hours before the event are eligible for a full refund. Cancellations within 48 hours are non-refundable. No-shows forfeit their booking entirely.' },
          { heading: '5. Prohibited Conduct', text: 'Users may not use our platform for any unlawful purpose, attempt to gain unauthorized access, or engage in behavior that disrupts other users\' experience.' },
          { heading: '6. Changes to Terms', text: 'EventXpert reserves the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.' },
        ].map(({ heading, text }) => (
          <div key={heading} style={{ marginBottom: '1.25rem' }}>
            <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.3rem' }}>{heading}</p>
            <p style={{ margin: 0 }}>{text}</p>
          </div>
        ))}
      </div>
    )
  },

  privacy: {
    title: '🔒 Privacy Policy',
    content: (
      <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', lineHeight: '1.8' }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginBottom: '1rem' }}>Last updated: June 2025</p>
        {[
          { heading: 'Information We Collect', text: 'We collect information you provide directly, such as your name, email, and profile photo during registration. We also collect booking history and usage data to improve your experience.' },
          { heading: 'How We Use Your Information', text: 'Your data is used to process bookings, send confirmation emails, provide customer support, and improve our services. We do not sell your personal information to third parties.' },
          { heading: 'Data Storage & Security', text: 'All data is stored on secure servers with encryption. Profile photos are stored on our private storage. We follow industry best practices to protect your information.' },
          { heading: 'Cookies', text: 'We use cookies to keep you logged in and remember your preferences. You can disable cookies in your browser, but some features may not work correctly.' },
          { heading: 'Your Rights', text: 'You have the right to access, correct, or delete your personal data at any time. Contact us at privacy@eventxpert.com to make a request.' },
          { heading: 'Contact Us', text: 'For any privacy-related questions, reach out to us at privacy@eventxpert.com or through the Contact section on our homepage.' },
        ].map(({ heading, text }) => (
          <div key={heading} style={{ marginBottom: '1.25rem' }}>
            <p style={{ color: 'white', fontWeight: '600', marginBottom: '0.3rem' }}>{heading}</p>
            <p style={{ margin: 0 }}>{text}</p>
          </div>
        ))}
      </div>
    )
  }
};


// ============================
// Reusable Modal Component
// ============================
const FooterModal = ({ modalKey, onClose }) => {
  const modal = MODAL_CONTENT[modalKey];
  if (!modal) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        background: 'rgba(0,0,0,0.8)', zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1rem', boxSizing: 'border-box'
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#12122a',
          border: '1px solid rgba(99,102,241,0.25)',
          borderRadius: '16px',
          width: '100%',
          maxWidth: '520px',
          maxHeight: '80vh',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
          overflow: 'hidden'
        }}
      >
        {/* Modal Header */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          flexShrink: 0
        }}>
          <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'white', fontWeight: '700' }}>
            {modal.title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.08)', border: 'none',
              color: 'white', width: '32px', height: '32px', borderRadius: '50%',
              cursor: 'pointer', fontSize: '1rem', display: 'flex',
              alignItems: 'center', justifyContent: 'center', flexShrink: 0
            }}
          >
            ✕
          </button>
        </div>

        {/* Modal Body - Scrollable */}
        <div style={{ padding: '1.5rem', overflowY: 'auto' }}>
          {modal.content}
        </div>
      </div>
    </div>
  );
};


// ============================
// Footer Component
// ============================
const Footer = () => {
  const [activeModal, setActiveModal] = useState(null);

  const openModal = (key) => setActiveModal(key);
  const closeModal = () => setActiveModal(null);

  return (
    <>
      <footer className="footer">
        <div className="footer-top-border"></div>
        <div className="footer-container">
          <div className="footer-grid">

            {/* Brand Column */}
            <div className="footer-col brand-col">
              <a href="/" className="footer-logo">
                <span className="logo-icon"></span>
                <span className="logo-text">EventXpert</span>
              </a>
              <p className="footer-description">
                The premier booking platform for exceptional events. Discover, book, and experience unforgettable moments with us.
              </p>
              <div className="social-links">
                <a href="#twitter" aria-label="Twitter" className="social-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" /></svg>
                </a>
                <a href="#instagram" aria-label="Instagram" className="social-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.20 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                </a>
                <a href="#facebook" aria-label="Facebook" className="social-icon">
                  <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0z" /></svg>
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="footer-col">
              <h3 className="footer-heading">Quick Links</h3>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#events">Upcoming Events</a></li>
                <li><a href="#about">About Us</a></li>
                {/* ✅ Pricing - popup */}
                <li>
                  <button
                    onClick={() => openModal('pricing')}
                    style={{
                      background: 'none', border: 'none', padding: 0,
                      color: 'inherit', cursor: 'pointer', font: 'inherit',
                      textAlign: 'left', textDecoration: 'none',
                      opacity: 0.7, transition: 'opacity 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.opacity = 1}
                    onMouseLeave={e => e.target.style.opacity = 0.7}
                  >
                    Pricing
                  </button>
                </li>
              </ul>
            </div>

            {/* Support Column */}
            <div className="footer-col">
              <h3 className="footer-heading">Support</h3>
              <ul className="footer-links">
                {/* ✅ FAQ - popup */}
                <li>
                  <button
                    onClick={() => openModal('faq')}
                    style={{
                      background: 'none', border: 'none', padding: 0,
                      color: 'inherit', cursor: 'pointer', font: 'inherit',
                      textAlign: 'left', opacity: 0.7, transition: 'opacity 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.opacity = 1}
                    onMouseLeave={e => e.target.style.opacity = 0.7}
                  >
                    FAQ
                  </button>
                </li>
                <li><a href="#contact">Contact Support</a></li>
                {/* ✅ Terms of Service - popup */}
                <li>
                  <button
                    onClick={() => openModal('terms')}
                    style={{
                      background: 'none', border: 'none', padding: 0,
                      color: 'inherit', cursor: 'pointer', font: 'inherit',
                      textAlign: 'left', opacity: 0.7, transition: 'opacity 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.opacity = 1}
                    onMouseLeave={e => e.target.style.opacity = 0.7}
                  >
                    Terms of Service
                  </button>
                </li>
                {/* ✅ Privacy Policy - popup */}
                <li>
                  <button
                    onClick={() => openModal('privacy')}
                    style={{
                      background: 'none', border: 'none', padding: 0,
                      color: 'inherit', cursor: 'pointer', font: 'inherit',
                      textAlign: 'left', opacity: 0.7, transition: 'opacity 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.opacity = 1}
                    onMouseLeave={e => e.target.style.opacity = 0.7}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            {/* Newsletter Column */}
            <div className="footer-col newsletter-col">
              <h3 className="footer-heading">Stay Updated</h3>
              <p className="newsletter-text">Subscribe to our newsletter for the latest events and exclusive offers.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email" className="newsletter-input" required />
                <button type="submit" className="newsletter-btn" aria-label="Subscribe">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"></line>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                  </svg>
                </button>
              </form>
            </div>

          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-container">
            <p>&copy; {new Date().getFullYear()} EventXport. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* ✅ Modal render - footer ની બહાર */}
      {activeModal && (
        <FooterModal modalKey={activeModal} onClose={closeModal} />
      )}
    </>
  );
};

export default Footer;