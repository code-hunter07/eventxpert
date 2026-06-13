import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const UpdateProfileModal = ({ onClose }) => {
  const { user, updateUser } = useContext(AuthContext);
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState(user.fullName);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    // Preview બતાવો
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
        updateUser(result.user); // Context અને localStorage update
        onClose();
        alert('Profile updated successfully!');
      } else {
        setError(result.message || 'Update failed');
      }
    } catch (err) {
      setError('Server error.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: 'rgba(0,0,0,0.7)', zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: '#1a1a2e', borderRadius: '12px', padding: '2rem',
        width: '400px', color: 'white'
      }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Update Profile</h2>

        {error && <p style={{ color: '#ff4d4f' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          {/* Preview */}
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <img
              src={preview || `http://localhost:5000${user.profilePic}`}
              alt="Preview"
              style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Profile Photo</label><br />
            <input type="file" accept="image/*" onChange={handleFileChange}
              style={{ marginTop: '0.5rem' }} />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label>Full Name</label><br />
            <input
              type="text" value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{
                width: '100%', padding: '0.5rem', marginTop: '0.5rem',
                borderRadius: '8px', border: '1px solid #6366f1',
                background: '#0f0f23', color: 'white'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button type="submit" disabled={loading}
              style={{
                flex: 1, padding: '0.75rem', borderRadius: '8px',
                background: '#6366f1', color: 'white', border: 'none', cursor: 'pointer'
              }}>
              {loading ? 'Updating...' : 'Update'}
            </button>
            <button type="button" onClick={onClose}
              style={{
                flex: 1, padding: '0.75rem', borderRadius: '8px',
                background: 'transparent', color: 'white',
                border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer'
              }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProfileModal;