import { useState, FormEvent } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@way2day.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');

  if (isAuthenticated) return <Navigate to="/" replace />;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Enter email and password');
      return;
    }
    const ok = login(email, password);
    if (ok) navigate('/', { replace: true });
    else setError('Login failed');
  };

  return (
    <div className="login-page">
      <div className="login-visual">
        <div className="login-visual-content">
          <img src="/logo.png" alt="Way2Day" />
          <h1>
            <span>Way2Day</span> Ops Control
          </h1>
          <p>
            Manage KYC, AI matching, live shipments, pricing, contracts and
            disputes across Tamil Nadu logistics lanes — from one admin console.
          </p>
        </div>
      </div>
      <div className="login-form-wrap">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Sign in</h2>
          <p className="subtitle">Admin access for Way2Day platform</p>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              className="form-control"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@way2day.com"
              autoComplete="username"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              className="form-control"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          {error && (
            <p style={{ color: 'var(--danger)', fontSize: '0.85rem', marginBottom: 12 }}>
              {error}
            </p>
          )}
          <Button variant="primary" type="submit" style={{ width: '100%', padding: '11px' }}>
            Sign in
          </Button>
          <p className="login-hint">Demo: any email & password will work</p>
        </form>
      </div>
    </div>
  );
}
