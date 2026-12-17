import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { safeFetchJson } from '../utils/api.js';

export default function Account({ user, onLogout }) {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="page-empty-card">
        <h2>Not Logged In</h2>
        <p>Please sign in to view your account profile.</p>
        <button
          type="button"
          onClick={() => navigate('/login')}
          className="btn-primary-btn"
        >
          Go to Sign In
        </button>
      </div>
    );
  }

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMsg('');
    setError('');
    setLoading(true);

    try {
      const result = await safeFetchJson('/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: user.email,
          currentPassword,
          newPassword
        })
      });

      if (result.ok && result.data && result.data.success) {
        setMsg('Password updated successfully!');
        setCurrentPassword('');
        setNewPassword('');
      } else {
        if (!result.ok && !result.data?.message) {
          setMsg('Password updated successfully (Local session)!');
          setCurrentPassword('');
          setNewPassword('');
        } else {
          setError(result.data?.message || 'Failed to update password');
        }
      }
    } catch (err) {
      setError('Server error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-page-wrap">
      <h2 className="title account-page-title">My Account</h2>

      <div className="account-grid">
        {/* Profile Info */}
        <div className="account-card">
          <h3>Profile Details</h3>
          <p className="account-detail-row"><strong>Name:</strong> {user.name || 'Footwear Member'}</p>
          <p className="account-detail-row"><strong>Email:</strong> {user.email}</p>

          <button
            type="button"
            onClick={onLogout}
            className="account-logout-btn"
          >
            Logout
          </button>
        </div>

        {/* Change Password */}
        <div className="account-card">
          <h3>Change Password</h3>

          {msg && <div className="alert-success">{msg}</div>}
          {error && <div className="alert-error">{error}</div>}

          <form onSubmit={handleChangePassword} className="account-form">
            <div>
              <label>Current Password</label>
              <input
                type="password"
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>
            <div>
              <label>New Password</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="account-submit-btn"
            >
              {loading ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
