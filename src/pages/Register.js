import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useToast } from '../hooks/useToast';
import FormInput from '../components/FormInput';
import LoadingSpinner from '../components/LoadingSpinner';

const Register = () => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const { signup, loginWithGoogle, currentUser, loading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Redirect if user is already logged in
  useEffect(() => {
    if (!loading && currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [currentUser, loading, navigate]);

  const validateForm = () => {
    const newErrors = {};
    if (!displayName.trim()) newErrors.displayName = 'Name is required';
    else if (displayName.trim().length < 2)
      newErrors.displayName = 'Name must be at least 2 characters';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = 'Please enter a valid email';
    if (!password) newErrors.password = 'Password is required';
    else if (password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';
    if (!confirmPassword) newErrors.confirmPassword = 'Please confirm your password';
    else if (password !== confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);
    try {
      await signup(email, password, displayName);
      showToast('Welcome to Lovitas Resort!', 'success');
      navigate('/dashboard');
    } catch (error) {
      showToast(error.message || 'Failed to register', 'error');
      setErrors({ submit: error.message });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    try {
      await loginWithGoogle();
      showToast('Welcome to Lovitas Resort!', 'success');
      navigate('/dashboard');
    } catch (error) {
      showToast(error.message || 'Google sign-in failed', 'error');
    } finally {
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="lovitas-auth-page">
      <div className="lovitas-auth-bg" />
      <div className="lovitas-auth-container">
        <div className="lovitas-auth-brand">
          <div className="lovitas-logo-mark">L</div>
          <h1 className="lovitas-wordmark">Lovitas</h1>
          <p className="lovitas-wordmark-sub">Resort &amp; Recreation Center</p>
        </div>

        <div className="lovitas-auth-card">
          <div className="lovitas-auth-header">
            <h2 className="lovitas-auth-title">Create your account</h2>
            <p className="lovitas-auth-subtitle">Start booking your resort experience today</p>
          </div>

          <button
            onClick={handleGoogleSignup}
            disabled={isGoogleLoading || isLoading}
            className="lovitas-google-btn"
          >
            {isGoogleLoading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <GoogleIcon />
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <div className="lovitas-divider">
            <span>or register with email</span>
          </div>

          <form onSubmit={handleRegister} className="lovitas-form">
            <FormInput
              label="Full Name"
              type="text"
              placeholder="Juan dela Cruz"
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                if (errors.displayName) setErrors({ ...errors, displayName: '' });
              }}
              error={errors.displayName}
              required
              disabled={isLoading}
            />
            <FormInput
              label="Email Address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: '' });
              }}
              error={errors.email}
              required
              disabled={isLoading}
            />
            <FormInput
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) setErrors({ ...errors, password: '' });
              }}
              error={errors.password}
              required
              disabled={isLoading}
            />
            <FormInput
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => {
                setConfirmPassword(e.target.value);
                if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
              }}
              error={errors.confirmPassword}
              required
              disabled={isLoading}
            />
            {errors.submit && (
              <div className="lovitas-error-banner">{errors.submit}</div>
            )}
            <button type="submit" disabled={isLoading || isGoogleLoading} className="lovitas-primary-btn lovitas-form-submit">
              {isLoading ? <LoadingSpinner size="sm" /> : '🌴 Create Account'}
            </button>
          </form>

          <p className="lovitas-auth-footer">
            Already have an account?{' '}
            <Link to="/login" className="lovitas-link">Sign in</Link>
          </p>
        </div>

        <p className="lovitas-security-note">🔒 Your data is protected with enterprise-grade security</p>
      </div>
    </div>
  );
};

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
    <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"/>
    <path d="M3.964 10.71A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
    <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
  </svg>
);

export default Register;