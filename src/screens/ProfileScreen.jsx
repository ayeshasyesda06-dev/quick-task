import React, { useState } from 'react';
import { Camera, Moon, Globe, LogOut, Trash2 } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ProfileScreen = () => {
  const { data, updateUser, toggleTheme, deleteAccount } = useAppContext();
  const { user } = data;

  const [formData, setFormData] = useState({
    name: user.name || '',
    professionalTitle: user.professionalTitle || '',
    email: user.email || '',
    password: ''
  });

  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setIsSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateUser({
      name: formData.name,
      professionalTitle: formData.professionalTitle,
      email: formData.email
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete your account? This will clear all local data.")) {
      deleteAccount();
    }
  };

  return (
    <>
      <header className="screen-header">
        <div style={{ width: 24 }} />
        <h1 className="screen-title">Profile Setup</h1>
        <div style={{ width: 24 }} />
      </header>

      <div className="screen-content">
        <form onSubmit={handleSave}>
          <div className="profile-avatar-container">
            <div className="profile-avatar">
              {user.avatar ? (
                <img src={user.avatar} alt="Profile" />
              ) : (
                <Camera size={32} />
              )}
              <div className="edit-icon">
                <span style={{ fontSize: '10px', fontWeight: '600' }}>EDIT</span>
              </div>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: '700', marginTop: '1rem' }}>{user.name}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{user.professionalTitle}</div>
          </div>

          <div className="section-title">PERSONAL INFO</div>
          
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input 
              type="text" 
              name="name"
              className="input-field" 
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Professional Title</label>
            <input 
              type="text" 
              name="professionalTitle"
              className="input-field" 
              placeholder="e.g., Digital Designer"
              value={formData.professionalTitle}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Email</label>
            <input 
              type="email" 
              name="email"
              className="input-field" 
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group" style={{ marginBottom: '2rem' }}>
            <label className="input-label">Password</label>
            <input 
              type="password" 
              name="password"
              className="input-field" 
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="primary-btn" style={{ marginBottom: '2rem' }}>
            {isSaved ? "Saved Successfully!" : "Save Changes"}
          </button>
        </form>

        <div className="section-title">PREFERENCES</div>
        <div className="settings-list" style={{ marginBottom: '2rem' }}>
          <div className="setting-item">
            <Moon size={20} className="setting-icon" />
            <div className="setting-label">Dark Mode</div>
            <label className="switch">
              <input type="checkbox" checked={data.theme === 'dark'} onChange={toggleTheme} />
              <span className="slider"></span>
            </label>
          </div>
          <div className="setting-item">
            <Globe size={20} className="setting-icon" />
            <div className="setting-label">Language</div>
            <div className="setting-value" style={{ marginRight: '0.5rem', color: 'var(--text-secondary)' }}>
              {user.language}
            </div>
          </div>
        </div>

        <div className="settings-list">
          <div className="setting-item" style={{ cursor: 'pointer' }}>
            <LogOut size={20} className="setting-icon" />
            <div className="setting-label" style={{ color: 'var(--accent-blue)' }}>Log out</div>
          </div>
          <div className="setting-item" onClick={handleDelete} style={{ cursor: 'pointer' }}>
            <Trash2 size={20} className="setting-icon danger-text" />
            <div className="setting-label danger-text">Delete My Account</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProfileScreen;
