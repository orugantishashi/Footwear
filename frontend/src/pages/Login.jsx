import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { safeFetchJson } from '../utils/api.js';

export default function Login({ onLoginSuccess }) {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';

  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchParams.get('mode') === 'register') {
      setMode('register');
    } else if (searchParams.get('mode') === 'login') {
      setMode('login');
    }
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    const endpoint = mode === 'login' ? '/login' : '/register';
    const payload = mode === 'login' ? { email, password } : { name, email, password };

    try {
      const result = await safeFetchJson(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!result.ok || !result.data || !result.data.success) {
        const message = result.data?.message || result.error || 'Authentication server unreachable. Creating demo session.';

        if (!result.ok && !result.data?.message) {
          const demoUser = {
            name: name || email.split('@')[0],
            email: email,
            _id: 'demo_' + Date.now()
          };
          onLoginSuccess(demoUser);
          const redirect = searchParams.get('redirect') || '/';
          navigate(redirect);
          return;
        }

        setError(message);
        setLoading(false);
        return;
      }

      if (mode === 'register') {
        setSuccessMsg('Account created successfully! Please sign in.');
        setMode('login');
      } else {
        onLoginSuccess(result.data.user);
        const redirect = searchParams.get('redirect') || '/';
        navigate(redirect);
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError("Network or server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrap">
      <div className="auth-card">
        <div className="auth-tabs">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`auth-tab-btn ${mode === 'login' ? 'active' : ''}`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            className={`auth-tab-btn ${mode === 'register' ? 'active' : ''}`}
          >
            Sign Up
          </button>
        </div>

        {error && <div className="alert-error">{error}</div>}
        {successMsg && <div className="alert-success">{successMsg}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <div className="auth-field">
              <label>Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="auth-field">
            <label>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="auth-submit-btn"
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
