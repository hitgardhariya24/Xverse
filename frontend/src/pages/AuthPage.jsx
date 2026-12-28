import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, AtSign, Eye, EyeOff, Heart, Sparkles, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const FRIENDS_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=600&q=80',
    alt: 'Friends smiling together outdoors',
  },
  {
    src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80',
    alt: 'Friends enjoying together at sunset',
  },
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80',
    alt: 'Friends hanging out and laughing together',
  },
  {
    src: 'https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=600&q=80',
    alt: 'Group of friends taking a trip together',
  },
];

const CENTER_PHOTO = {
  src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&q=80',
  alt: 'Mountain lake travel and nature moment',
};

const LIFESTYLE_PHOTOS = [
  {
    src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    alt: 'Photography camera lifestyle',
  },
  {
    src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
    alt: 'Food and dining lifestyle',
  },
  {
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80',
    alt: 'Fashion style portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80',
    alt: 'Coffee and everyday lifestyle moment',
  },
];

export default function AuthPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '', identifier: '' });
  const [avatar, setAvatar] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const { login, register, forgotPassword } = useAuth();
  const navigate = useNavigate();

  const collagePhotos = useMemo(() => {
    const left = FRIENDS_PHOTOS[Math.floor(Math.random() * FRIENDS_PHOTOS.length)];
    const right = LIFESTYLE_PHOTOS[Math.floor(Math.random() * LIFESTYLE_PHOTOS.length)];
    return [left, right, CENTER_PHOTO];
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    try {
      if (mode === 'login') {
        await login({ identifier: form.identifier, password: form.password });
        navigate('/');
        return;
      }
      if (mode === 'forgot') {
        await forgotPassword(form.email);
        return;
      }

      const payload = new FormData();
      payload.append('name', form.name);
      payload.append('username', form.username);
      payload.append('email', form.email);
      payload.append('password', form.password);
      if (avatar) payload.append('avatar', avatar);
      await register(payload);
      navigate('/');
    } catch (error) {
      // The toast stays readable and the form stays on the auth page.
      console.error(error);
    }
  };

  return (
    <div className="xv-auth-page">
      {/* Left 55% Showcase Section (Desktop) */}
      <section className="xv-auth-left">
        <div className="xv-auth-logo">
          <div className="brand-mark">X</div>
          <span>Xverse</span>
        </div>

        <div className="xv-auth-showcase">
          <motion.h1
            className="xv-auth-headline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            Connect. <span className="xv-gradient-text">Share.</span>{' '}
            <span className="xv-gradient-text">Explore.</span>
          </motion.h1>

          <div className="xv-collage" aria-hidden="true">
            {/* Left Tilted Photo */}
            <motion.div
              className="xv-collage-card xv-collage-left"
              initial={{ opacity: 0, y: 24, rotate: -10 }}
              animate={{ opacity: 1, y: [0, -7, 0], rotate: -8 }}
              transition={{
                opacity: { duration: 0.5, delay: 0.1 },
                y: { repeat: Infinity, duration: 5.5, ease: 'easeInOut' },
              }}
            >
              <img
                src={collagePhotos[0].src}
                alt={collagePhotos[0].alt}
                className="w-full h-full object-cover"
              />
              <div className="xv-collage-pill">
                <MessageCircle size={12} />
                <span>Friends</span>
              </div>
            </motion.div>

            {/* Right Tilted Photo */}
            <motion.div
              className="xv-collage-card xv-collage-right"
              initial={{ opacity: 0, y: 24, rotate: 10 }}
              animate={{ opacity: 1, y: [0, -8, 0], rotate: 8 }}
              transition={{
                opacity: { duration: 0.5, delay: 0.2 },
                y: { repeat: Infinity, duration: 6.2, ease: 'easeInOut', delay: 0.6 },
              }}
            >
              <img
                src={collagePhotos[1].src}
                alt={collagePhotos[1].alt}
                className="w-full h-full object-cover"
              />
              <div className="xv-collage-pill">
                <Sparkles size={12} />
                <span>Explore</span>
              </div>
            </motion.div>

            {/* Center Featured Photo */}
            <motion.div
              className="xv-collage-card xv-collage-center"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
              transition={{
                opacity: { duration: 0.5, delay: 0.15 },
                scale: { duration: 0.5, delay: 0.15 },
                y: { repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.3 },
              }}
            >
              <img
                src={collagePhotos[2].src}
                alt={collagePhotos[2].alt}
                className="w-full h-full object-cover"
              />
              <div className="xv-collage-badge">
                <Heart size={14} fill="#f43f5e" color="#f43f5e" />
                <span>2.4k</span>
              </div>
              <div className="xv-collage-pill">
                <Heart size={12} fill="#ec4899" color="#ec4899" />
                <span>Moments</span>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="xv-auth-left-foot">
          <span> </span>
        </div>
      </section>

      {/* Right 45% Login Form Section */}
      <section className="xv-auth-right">
        <motion.div
          className="xv-auth-form-shell"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Mobile-only Brand Header */}
          <div className="xv-auth-mobile-brand">
            <div className="brand-mark brand-mark-large">X</div>
            <span>Xverse</span>
          </div>

          <div className="xv-auth-heading">
            <h2>
              {mode === 'register'
                ? 'Create your Xverse account'
                : mode === 'forgot'
                  ? 'Reset your password'
                  : 'Log into Xverse'}
            </h2>
            {mode !== 'login' ? (
              <p>
                {mode === 'register'
                  ? 'Join the community and start sharing.'
                  : 'Enter your email to receive reset instructions.'}
              </p>
            ) : null}
          </div>

          <form className="auth-form xv-auth-form" onSubmit={submit}>
            <AnimatePresence mode="popLayout">
              {mode === 'register' ? (
                <motion.div
                  key="reg-fields"
                  className="flex flex-col gap-3"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  <div className="auth-input-wrap">
                    <User size={16} className="auth-input-icon" />
                    <input
                      value={form.name}
                      onChange={(event) => setForm({ ...form, name: event.target.value })}
                      placeholder="Full name"
                    />
                  </div>
                  <div className="auth-input-wrap">
                    <AtSign size={16} className="auth-input-icon" />
                    <input
                      value={form.username}
                      onChange={(event) => setForm({ ...form, username: event.target.value })}
                      placeholder="Username"
                    />
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>

            {mode !== 'login' ? (
              <div className="auth-input-wrap">
                <Mail size={16} className="auth-input-icon" />
                <input
                  value={form.email}
                  onChange={(event) => setForm({ ...form, email: event.target.value })}
                  placeholder="Email address"
                />
              </div>
            ) : (
              <div className="auth-input-wrap">
                <Mail size={16} className="auth-input-icon" />
                <input
                  value={form.identifier}
                  onChange={(event) => setForm({ ...form, identifier: event.target.value })}
                  placeholder="Email address"
                />
              </div>
            )}

            {mode !== 'forgot' ? (
              <div className="auth-input-wrap">
                <Lock size={16} className="auth-input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => setForm({ ...form, password: event.target.value })}
                  placeholder="Password"
                  style={{ paddingRight: '42px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 text-[var(--muted)] hover:text-[var(--text)]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            ) : null}

            {mode === 'register' ? (
              <input
                type="file"
                accept="image/*"
                onChange={(event) => setAvatar(event.target.files?.[0] || null)}
              />
            ) : null}

            <button className="primary-btn xv-auth-submit" type="submit">
              {mode === 'login' ? 'Log in' : mode === 'register' ? 'Create account' : 'Send reset email'}
            </button>
          </form>

          {mode === 'login' ? (
            <button
              type="button"
              className="xv-auth-forgot-btn"
              onClick={() => setMode('forgot')}
            >
              Forgot password?
            </button>
          ) : null}

          <div className="divider-row"><span>or</span></div>

          <div className="social-login-row">
            <button
              type="button"
              className="social-login-btn"
              onClick={() => toast('Social sign-in is not connected yet')}
            >
              Continue with Google
            </button>
            <button
              type="button"
              className="social-login-btn"
              onClick={() => toast('Social sign-in is not connected yet')}
            >
              Continue with Apple
            </button>
          </div>

          {mode === 'login' ? (
            <button
              type="button"
              className="xv-auth-outline-btn"
              onClick={() => setMode('register')}
            >
              Create new account
            </button>
          ) : (
            <button
              type="button"
              className="xv-auth-outline-btn"
              onClick={() => setMode('login')}
            >
              Back to log in
            </button>
          )}

          <div className="auth-footer">
            <span>By continuing, you agree to our community standards and privacy policy.</span>
            <Link to="/reset-password/demo-token" className="muted-link">Password reset demo</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
