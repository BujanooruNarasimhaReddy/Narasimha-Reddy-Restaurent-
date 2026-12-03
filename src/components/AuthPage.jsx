import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Mail, 
  Lock, 
  User, 
  Phone, 
  ArrowRight, 
  Users, 
  UtensilsCrossed,
  Eye,
  EyeOff,
  KeyRound,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { registerUserToApi, fetchUsersFromApi } from '../services/api';

const DEFAULT_ACCOUNTS = [
  {
    id: 'user-bujanooru-1',
    name: 'Bujanooru Reddy',
    email: 'bujanooru@restaurant.com',
    role: 'Founder & Master Chef',
    phone: '+91 8247804969',
    avatar: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'user-narasimha-2',
    name: 'Narasimha Reddy',
    email: 'narasimhareddy@restaurant.com',
    role: 'VIP Patron of Honor',
    phone: '+91 8247804969',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'user-kavya-3',
    name: 'Kavya Reddy',
    email: 'kavya@restaurant.com',
    role: 'Royal Executive Patron',
    phone: '+91 8247804969',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
  }
];

export default function AuthPage({ onLogin }) {
  const [authMode, setAuthMode] = useState('register'); // 'register', 'login', or 'forgot'
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('bujanooru_users');
      return saved ? JSON.parse(saved) : DEFAULT_ACCOUNTS;
    } catch {
      return DEFAULT_ACCOUNTS;
    }
  });

  const [totalMembersCount, setTotalMembersCount] = useState(132);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 8247804969');
  const [password, setPassword] = useState('password123');

  // Eye Icon Password Visibility Toggles
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showResetNewPassword, setShowResetNewPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] = useState(false);

  // Forgot Password Form State
  const [resetEmail, setResetEmail] = useState('');
  const [resetNewPassword, setResetNewPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [resetStatus, setResetStatus] = useState(null); // { type: 'success' | 'error', message: string }

  // Load online members count & users from backend
  useEffect(() => {
    async function loadBackendUsers() {
      const result = await fetchUsersFromApi();
      if (result && result.users && result.users.length > 0) {
        setRegisteredUsers((prev) => {
          const combined = [...prev];
          result.users.forEach((u) => {
            if (!combined.some((x) => x.email.toLowerCase() === u.email.toLowerCase())) {
              combined.push(u);
            }
          });
          return combined;
        });
      }
      if (result && result.totalMembers) {
        setTotalMembersCount(result.totalMembers);
      }
    }
    loadBackendUsers();
  }, []);

  // Save registered users locally
  useEffect(() => {
    try {
      localStorage.setItem('bujanooru_users', JSON.stringify(registeredUsers));
    } catch {
      // ignore
    }
  }, [registeredUsers]);

  // Handle Register (Any user can register their own name)
  const handleRegister = async (e) => {
    if (e) e.preventDefault();
    const trimmedName = name.trim() || 'Valued Guest';
    const trimmedEmail = email.trim() || `${trimmedName.toLowerCase().replace(/\s+/g, '')}@family.com`;

    const newUserObj = {
      id: `user-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      phone: phone || '+91 8247804969',
      role: 'Registered Royal Member',
      avatar: `https://images.unsplash.com/photo-${1534528741775 + (registeredUsers.length % 5)}?auto=format&fit=crop&w=200&q=80`
    };

    // Try backend registration
    try {
      await registerUserToApi(newUserObj);
    } catch (err) {
      console.warn('Backend registration failed, using local user:', err);
    }

    // Add to local state
    setRegisteredUsers((prev) => [newUserObj, ...prev]);
    setTotalMembersCount((prev) => prev + 1);

    // Immediately open portal with this exact person's name & profile!
    onLogin(newUserObj);
  };

  // Handle Login
  const handleLogin = (e) => {
    if (e) e.preventDefault();
    // Look up user by email or name
    const found = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (found) {
      onLogin(found);
    } else {
      // Create profile with entered credentials
      const fallbackUser = {
        id: `user-${Date.now()}`,
        name: name.trim() || email.split('@')[0] || 'Royal Patron',
        email: email.trim() || 'guest@bujanooru.com',
        phone: phone || '+91 8247804969',
        role: 'VIP Patron',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      };
      setRegisteredUsers((prev) => [fallbackUser, ...prev]);
      onLogin(fallbackUser);
    }
  };

  // Handle Forgot Password Reset
  const handleResetPassword = (e) => {
    if (e) e.preventDefault();
    if (resetNewPassword !== resetConfirmPassword) {
      setResetStatus({ type: 'error', message: 'Passwords do not match. Please re-enter.' });
      return;
    }
    if (resetNewPassword.length < 6) {
      setResetStatus({ type: 'error', message: 'Password must be at least 6 characters.' });
      return;
    }

    const targetEmail = (resetEmail.trim() || email.trim() || 'guest@bujanooru.com').toLowerCase();
    const userIndex = registeredUsers.findIndex((u) => u.email.toLowerCase() === targetEmail);
    let updatedUser;

    if (userIndex !== -1) {
      const nextUsers = [...registeredUsers];
      nextUsers[userIndex] = { ...nextUsers[userIndex], password: resetNewPassword };
      setRegisteredUsers(nextUsers);
      updatedUser = nextUsers[userIndex];
    } else {
      updatedUser = {
        id: `user-${Date.now()}`,
        name: resetEmail.split('@')[0] || 'Valued Guest',
        email: resetEmail.trim(),
        password: resetNewPassword,
        phone: '+91 8247804969',
        role: 'Registered Royal Member',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
      };
      setRegisteredUsers((prev) => [updatedUser, ...prev]);
    }

    setResetStatus({ type: 'success', message: 'Password reset successfully! Opening your portal...' });
    setTimeout(() => {
      onLogin(updatedUser);
    }, 1200);
  };

  return (
    <div className="auth-overlay">
      <div className="auth-bg-deco" />

      <div className="auth-card-container">
        {/* Left Side: Brand Story & Member Stats */}
        <div className="auth-hero-side">
          <div>
            <div className="auth-brand">
              <div className="auth-brand-logo">
                <div style={{
                  width: 40,
                  height: 40,
                  borderRadius: 10,
                  background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#0b0d12',
                  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.45)'
                }}>
                  <UtensilsCrossed size={20} strokeWidth={2.4} />
                </div>
                <div style={{ lineHeight: 1.15 }}>
                  BUJANOORU'S <span style={{ color: 'var(--accent-amber)', fontSize: '0.68rem', display: 'block', letterSpacing: '0.04em' }}>FAMILY RESTAURANT</span>
                </div>
              </div>

              <div className="auth-hero-badge">
                <Sparkles size={12} color="#fbbf24" />
                <span>Royal Dining & Heritage</span>
              </div>
            </div>

            <div className="auth-hero-content" style={{ marginTop: '0.85rem' }}>
              <h2 className="auth-hero-title" style={{ fontSize: '1.65rem', marginBottom: '0.45rem' }}>
                Legendary Flavors, <br />
                Masterfully Curated.
              </h2>
              <p className="auth-hero-subtitle" style={{ fontSize: '0.84rem', lineHeight: 1.5, marginBottom: '0.85rem' }}>
                Welcome to <strong>Bujanooru's Family Restaurant</strong>. Indulge in authentic royal Dum Biryanis, wood-fired Pizzas, gourmet Burgers, crispy Snacks, and coastal Sea Foods.
              </p>
            </div>
          </div>

          <div>
            {/* Live Member Community Counter */}
            <div style={{
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-md)',
              padding: '0.65rem 0.85rem',
              marginBottom: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#10b981',
                flexShrink: 0
              }}>
                <Users size={16} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#fff' }}>
                  {totalMembersCount + registeredUsers.length} Registered Members
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  Active foodie community across India • Table reservation & live tracking
                </div>
              </div>
            </div>

            <div className="auth-hero-highlights" style={{ paddingTop: '0.5rem' }}>
              <div className="auth-stat-item">
                <h4 style={{ fontSize: '1.15rem' }}>4.9 ★</h4>
                <p style={{ fontSize: '0.72rem' }}>Top Rated</p>
              </div>
              <div className="auth-stat-item">
                <h4 style={{ fontSize: '1.15rem' }}>24+</h4>
                <p style={{ fontSize: '0.72rem' }}>Master Dishes</p>
              </div>
              <div className="auth-stat-item">
                <h4 style={{ fontSize: '1.15rem' }}>100%</h4>
                <p style={{ fontSize: '0.72rem' }}>Desi Ghee</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Register & Sign In Form */}
        <div className="auth-form-side">
          {/* Mobile Brand Header */}
          <div className="auth-mobile-header" style={{ display: 'none', marginBottom: '1rem', textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
              <div style={{
                width: 30,
                height: 30,
                borderRadius: 8,
                background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0b0d12'
              }}>
                <UtensilsCrossed size={16} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                BUJANOORU'S
              </span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--accent-amber)', margin: 0, fontWeight: 700 }}>
              FAMILY RESTAURANT & ROYAL DINING
            </p>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
              👥 {totalMembersCount + registeredUsers.length} registered members
            </div>
          </div>

          {/* Dual Tab Switcher: 100% IDENTICAL SIZE FOR TAB 1 AND TAB 2 */}
          <div className="auth-mode-tabs-container">
            <button
              type="button"
              className={`auth-tab-switch-btn ${authMode === 'register' ? 'active' : ''}`}
              onClick={() => setAuthMode('register')}
            >
              <Sparkles size={16} />
              <span>Create Account</span>
            </button>
            <button
              type="button"
              className={`auth-tab-switch-btn ${authMode === 'login' ? 'active' : ''}`}
              onClick={() => setAuthMode('login')}
            >
              <Lock size={15} />
              <span>Sign In</span>
            </button>
          </div>

          {/* Form Content */}
          {authMode === 'register' ? (
            /* ================= REGISTER FORM (TAB 1) ================= */
            <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--accent-amber)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  New Member Registration
                </span>
                <h3 className="serif-heading" style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginTop: 3, marginBottom: 3 }}>
                  Enter Your Name & Details
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', margin: 0 }}>
                  Register to get your personalized VIP food portal with discounts!
                </p>
              </div>

              {/* Full Name Input */}
              <div className="form-group" style={{ marginBottom: '0.65rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Your Full Name</label>
                <div className="input-with-icon">
                  <User size={16} className="input-icon" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Narasimha Reddy, Bujanooru, Rahul..."
                    className="form-input"
                    style={{ padding: '0.55rem 0.85rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="form-group" style={{ marginBottom: '0.65rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Email Address</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    required
                    placeholder="youremail@example.com"
                    className="form-input"
                    style={{ padding: '0.55rem 0.85rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div className="form-group" style={{ marginBottom: '0.65rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Mobile Number</label>
                <div className="input-with-icon">
                  <Phone size={16} className="input-icon" />
                  <input
                    type="tel"
                    placeholder="+91 8247804969"
                    className="form-input"
                    style={{ padding: '0.55rem 0.85rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="form-group" style={{ marginBottom: '0.95rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Create Password</label>
                <div className="input-with-icon">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showRegisterPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••••"
                    className="form-input has-toggle"
                    style={{ padding: '0.55rem 2.6rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                    className="password-toggle-btn"
                    title={showRegisterPassword ? "Hide password" : "Show password"}
                    aria-label="Toggle password visibility"
                  >
                    {showRegisterPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.7rem', fontSize: '0.92rem', fontWeight: 700 }}
              >
                <span>Register & Open My Portal</span>
                <ArrowRight size={17} />
              </button>

              <div style={{ textAlign: 'center', marginTop: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  style={{ background: 'none', border: 'none', color: 'var(--accent-amber)', fontSize: '0.78rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Already registered? Sign in to your portal here →
                </button>
              </div>
            </form>
          ) : authMode === 'login' ? (
            /* ================= SIGN IN FORM (TAB 2) ================= */
            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: '0.85rem' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--accent-amber)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  VIP Member Login
                </span>
                <h3 className="serif-heading" style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginTop: 3, marginBottom: 3 }}>
                  Welcome Back to Bujanooru's
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', margin: 0 }}>
                  Sign in with your registered account to manage orders and reservations.
                </p>
              </div>

              <div className="form-group" style={{ marginBottom: '0.75rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Email Address</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    required
                    placeholder="narasimhareddy@restaurant.com"
                    className="form-input"
                    style={{ padding: '0.55rem 0.85rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '0.95rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                  <label className="form-label" style={{ fontSize: '0.78rem', margin: 0 }}>Password</label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetEmail(email);
                      setResetStatus(null);
                      setAuthMode('forgot');
                    }}
                    className="forgot-password-link"
                    title="Click if you forgot your password"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="input-with-icon">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showLoginPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••••••"
                    className="form-input has-toggle"
                    style={{ padding: '0.55rem 2.6rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowLoginPassword(!showLoginPassword)}
                    className="password-toggle-btn"
                    title={showLoginPassword ? "Hide password" : "Show password"}
                    aria-label="Toggle password visibility"
                  >
                    {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.7rem', fontSize: '0.92rem', fontWeight: 700 }}
              >
                <span>Sign In to Portal</span>
                <ArrowRight size={17} />
              </button>

              <div style={{ textAlign: 'center', marginTop: '0.85rem' }}>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  style={{ background: 'none', border: 'none', color: 'var(--accent-amber)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  New to Bujanooru's? Create account here →
                </button>
              </div>
            </form>
          ) : (
            /* ================= FORGOT PASSWORD FORM (RECOVERY PAGE) ================= */
            <form onSubmit={handleResetPassword} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <div style={{ marginBottom: '0.85rem' }}>
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    background: 'none',
                    border: 'none',
                    color: 'var(--accent-amber)',
                    fontSize: '0.76rem',
                    cursor: 'pointer',
                    fontWeight: 700,
                    marginBottom: '0.45rem',
                    padding: 0
                  }}
                >
                  <ArrowLeft size={14} /> Back to Sign In
                </button>
                <div style={{ fontSize: '0.72rem', color: 'var(--accent-amber)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Account Security
                </div>
                <h3 className="serif-heading" style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginTop: 3, marginBottom: 3 }}>
                  Reset Your Password
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', margin: 0 }}>
                  Enter your registered email and choose a new secure password.
                </p>
              </div>

              {resetStatus && (
                <div style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: 'var(--radius-md)',
                  marginBottom: '0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: resetStatus.type === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                  border: resetStatus.type === 'success' ? '1px solid rgba(16, 185, 129, 0.4)' : '1px solid rgba(239, 68, 68, 0.4)',
                  color: resetStatus.type === 'success' ? '#34d399' : '#fca5a5'
                }}>
                  {resetStatus.type === 'success' ? <CheckCircle2 size={16} /> : <Lock size={16} />}
                  <span>{resetStatus.message}</span>
                </div>
              )}

              {/* Registered Email */}
              <div className="form-group" style={{ marginBottom: '0.7rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Registered Email Address</label>
                <div className="input-with-icon">
                  <Mail size={16} className="input-icon" />
                  <input
                    type="email"
                    required
                    placeholder="narasimhareddy@restaurant.com"
                    className="form-input"
                    style={{ padding: '0.55rem 0.85rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                  />
                </div>
              </div>

              {/* New Password */}
              <div className="form-group" style={{ marginBottom: '0.7rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>New Password</label>
                <div className="input-with-icon">
                  <Lock size={16} className="input-icon" />
                  <input
                    type={showResetNewPassword ? 'text' : 'password'}
                    required
                    placeholder="Enter new password (min 6 chars)"
                    className="form-input has-toggle"
                    style={{ padding: '0.55rem 2.6rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={resetNewPassword}
                    onChange={(e) => setResetNewPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetNewPassword(!showResetNewPassword)}
                    className="password-toggle-btn"
                    title={showResetNewPassword ? "Hide password" : "Show password"}
                    aria-label="Toggle password visibility"
                  >
                    {showResetNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div className="form-group" style={{ marginBottom: '0.95rem' }}>
                <label className="form-label" style={{ fontSize: '0.78rem', marginBottom: 4 }}>Confirm New Password</label>
                <div className="input-with-icon">
                  <KeyRound size={16} className="input-icon" />
                  <input
                    type={showResetConfirmPassword ? 'text' : 'password'}
                    required
                    placeholder="Re-enter new password"
                    className="form-input has-toggle"
                    style={{ padding: '0.55rem 2.6rem 0.55rem 2.3rem', fontSize: '0.88rem' }}
                    value={resetConfirmPassword}
                    onChange={(e) => setResetConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowResetConfirmPassword(!showResetConfirmPassword)}
                    className="password-toggle-btn"
                    title={showResetConfirmPassword ? "Hide password" : "Show password"}
                    aria-label="Toggle password visibility"
                  >
                    {showResetConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.7rem', fontSize: '0.92rem', fontWeight: 700 }}
              >
                <span>Update Password & Open Portal</span>
                <ArrowRight size={17} />
              </button>

              <div style={{ textAlign: 'center', marginTop: '0.85rem' }}>
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  style={{ background: 'none', border: 'none', color: 'var(--accent-amber)', fontSize: '0.8rem', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Remember your password? Sign in here →
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
