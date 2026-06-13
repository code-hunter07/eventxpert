import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

// ✅ Update Profile Modal Component
const UpdateProfileModal = ({ onClose }) => {
  const { user, updateUser } = useContext(AuthContext);
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState(user.fullName);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `http://localhost:5000${path}`;
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const data = new FormData();
    data.append('fullName', fullName);
    if (profilePic) data.append('profilePic', profilePic);

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/auth/update-profile', {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: data
      });

      const result = await response.json();

      if (response.ok) {
        updateUser(result.user);
        onClose();
        alert('Profile updated successfully!');
      } else {
        setError(result.message || 'Update failed');
      }
    } catch (err) {
      setError('Server error. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Backdrop
    <div
      onClick={onClose}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        background: 'rgba(0,0,0,0.75)', zIndex: 9999,
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}
    >
      {/* Modal Box - click અંદર થાય તો close ન થાય */}
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#1a1a2e', borderRadius: '16px', padding: '2rem',
          width: '420px', color: 'white',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          boxShadow: '0 25px 50px rgba(0,0,0,0.5)'
        }}
      >
        <h2 style={{ marginBottom: '0.25rem', fontSize: '1.4rem' }}>Update Profile</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          Change your name or profile picture
        </p>

        {error && (
          <p style={{ color: '#ff4d4f', background: 'rgba(255,77,79,0.1)', padding: '0.5rem 1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          {/* Preview */}
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            {(preview || user.profilePic) ? (
              <img
                src={preview || getImageUrl(user.profilePic)}
                alt="Preview"
                style={{
                  width: '90px', height: '90px', borderRadius: '50%',
                  objectFit: 'cover', border: '3px solid #6366f1'
                }}
              />
            ) : (
              <div style={{
                width: '90px', height: '90px', borderRadius: '50%',
                backgroundColor: '#4f46e5', display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: 'white', fontWeight: 'bold', fontSize: '2rem',
                margin: '0 auto', border: '3px solid #6366f1'
              }}>
                {user.fullName.charAt(0).toUpperCase()}
              </div>
            )}
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: '0.5rem' }}>
              Click below to change photo
            </p>
          </div>

          {/* File Input */}
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
              Profile Photo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              style={{
                display: 'block', marginTop: '0.4rem', width: '100%',
                color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem'
              }}
            />
          </div>

          {/* Full Name Input */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)' }}>
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{
                display: 'block', width: '100%', padding: '0.6rem 0.8rem',
                marginTop: '0.4rem', borderRadius: '8px',
                border: '1px solid rgba(99,102,241,0.4)',
                background: '#0f0f23', color: 'white',
                fontSize: '0.95rem', outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="submit"
              disabled={loading}
              style={{
                flex: 1, padding: '0.75rem', borderRadius: '8px',
                background: loading ? '#4f46e5aa' : 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                color: 'white', border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                fontWeight: '600', fontSize: '0.95rem'
              }}
            >
              {loading ? 'Updating...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1, padding: '0.75rem', borderRadius: '8px',
                background: 'transparent', color: 'rgba(255,255,255,0.7)',
                border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer',
                fontWeight: '600', fontSize: '0.95rem'
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


// ✅ Main Navbar Component
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false); // ✅ Modal state
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, path, hash) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/' + hash);
    } else {
      if (hash === '') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const getImageUrl = (path) => {
    if (!path) return null;
    if (path.startsWith('http')) return path;
    return `http://localhost:5000${path}`;
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <span className="logo-text">EventXpert</span>
          </Link>

          <div className={`navbar-links ${isMobileMenuOpen ? 'active' : ''}`}>
            <a href="/" className="nav-link" onClick={(e) => handleNavClick(e, '/', '')}>Home</a>
            <a href="#events" className="nav-link" onClick={(e) => handleNavClick(e, '/', '#events')}>Events</a>
            <a href="#about" className="nav-link" onClick={(e) => handleNavClick(e, '/', '#about')}>About</a>
            <a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, '/', '#contact')}>Contact</a>
            <Link to="/check-status" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>Check Status</Link>
            {user && user.role === 'admin' && (
              <Link to="/admin" className="nav-link" style={{ color: '#ef4444', fontWeight: 'bold' }} onClick={() => setIsMobileMenuOpen(false)}>
                Admin Panel
              </Link>
            )}

            {/* Mobile Auth Links */}
            {user ? (
              <div className="mobile-only" style={{ width: '100%' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', width: '100%' }}>
                  {user.profilePic && (
                    <img
                      src={getImageUrl(user.profilePic)}
                      alt="Profile"
                      onClick={() => { setShowUpdateModal(true); setIsMobileMenuOpen(false); }}
                      style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #6366f1', cursor: 'pointer' }}
                    />
                  )}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <span style={{ color: 'white', fontWeight: 'bold' }}>Hi, {user.fullName.split(' ')[0]}</span>
                    <span style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '12px', background: user.role === 'admin' ? 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)' : 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', color: 'white', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>
                      {user.role === 'admin' ? 'Admin' : 'User'}
                    </span>
                  </div>
                  <button onClick={() => { logout(); setIsMobileMenuOpen(false); }} className="btn-primary" style={{ width: '100%', background: 'transparent', border: '1px solid #ff4d4f', color: '#ff4d4f' }}>
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/login" className="btn-primary mobile-only" style={{ textDecoration: 'none', textAlign: 'center' }}>Login</Link>
            )}
          </div>

          {/* ✅ Desktop Actions - Profile picture clickable */}
          <div className="navbar-actions desktop-only">
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {user.profilePic ? (
                  <img
                    src={getImageUrl(user.profilePic)}
                    alt="Profile"
                    onClick={() => setShowUpdateModal(true)}
                    title="Click to update profile"
                    style={{
                      width: '40px', height: '40px', borderRadius: '50%',
                      objectFit: 'cover', border: '2px solid #6366f1',
                      cursor: 'pointer',                    // ✅ pointer cursor
                      transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                    onMouseEnter={e => {
                      e.target.style.transform = 'scale(1.1)';
                      e.target.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.4)';
                    }}
                    onMouseLeave={e => {
                      e.target.style.transform = 'scale(1)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                ) : (
                  <div
                    onClick={() => setShowUpdateModal(true)}
                    title="Click to update profile"
                    style={{
                      width: '40px', height: '40px', borderRadius: '50%',
                      backgroundColor: '#4f46e5', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: 'white', fontWeight: 'bold',
                      cursor: 'pointer'                     // ✅ pointer cursor
                    }}
                  >
                    {user.fullName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <span style={{ color: 'white', fontWeight: '500', lineHeight: '1.2' }}>{user.fullName}</span>
                  <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: '10px', background: user.role === 'admin' ? 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)' : 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)', color: 'white', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '2px', width: 'fit-content' }}>
                    {user.role === 'admin' ? 'Admin' : 'User'}
                  </span>
                </div>
                <button
                  onClick={logout}
                  style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '0.5rem 1rem', borderRadius: '50px', cursor: 'pointer', marginLeft: '0.5rem' }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary" style={{ textDecoration: 'none' }}>Login</Link>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </button>
        </div>
      </nav>

      {/* ✅ Modal - Navbar ની બહાર render થાય */}
      {showUpdateModal && (
        <UpdateProfileModal onClose={() => setShowUpdateModal(false)} />
      )}
    </>
  );
};

export default Navbar;
