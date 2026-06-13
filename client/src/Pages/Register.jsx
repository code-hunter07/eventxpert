import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Login.css'; 

const Register = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isAdmin, setIsAdmin] = useState(false);
  const [profilePic, setProfilePic] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setProfilePic(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match!");
      return;
    }

    // Create form data for image upload
    const data = new FormData();
    data.append('fullName', formData.fullName);
    data.append('email', formData.email);
    data.append('password', formData.password);
    data.append('role', isAdmin ? 'admin' : 'user');
    if (profilePic) {
      data.append('profilePic', profilePic);
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        body: data
      });

      const result = await response.json();

      if (response.ok) {
        // Automatically log them in after registration (or you can redirect to login)
        navigate('/login');
        alert('Registration successful! Please login.');
      } else {
        setError(result.message || 'Registration failed');
      }
    } catch (err) {
      setError('Server error. Make sure the backend is running.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container" style={{ marginTop: '50px' }}>
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">Create Account</h1>
            <p className="auth-subtitle">Join EventXport and upload your photo!</p>
          </div>

          {error && <div style={{ color: '#ff4d4f', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}

          <form className="auth-form" onSubmit={handleSubmit} encType="multipart/form-data">
            
            {/* Image Upload Field */}
            <div className="form-group">
              <label htmlFor="profilePic">Profile Photo</label>
              <input 
                type="file" 
                id="profilePic" 
                accept="image/*"
                onChange={handleFileChange}
                style={{ padding: '0.5rem' }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input 
                type="text" 
                id="fullName" 
                placeholder="John Doe"
                value={formData.fullName}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email" 
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password" 
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required 
                minLength="8"
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input 
                type="password" 
                id="confirmPassword" 
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                required 
                minLength="8"
              />
            </div>

            <div className="form-options">
              <label className="remember-me">
                <input 
                  type="checkbox" 
                  checked={isAdmin} 
                  onChange={(e) => setIsAdmin(e.target.checked)} 
                />
                <span>Register as Admin (For Testing)</span>
              </label>
            </div>

            <button type="submit" className="auth-btn">Sign Up</button>
          </form>

          <div className="auth-footer">
            <p>Already have an account? <Link to="/login" className="auth-link">Sign In</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
