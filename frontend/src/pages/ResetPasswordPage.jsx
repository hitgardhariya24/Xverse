import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const { resetPassword } = useAuth();
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    await resetPassword(token, password);
    navigate('/');
  };

  return (
    <div className="auth-screen">
      <motion.div
        className="auth-panel glass-card max-w-md"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex items-center gap-3">
          <div className="brand-mark">X</div>
          <div>
            <span className="eyebrow">Security</span>
            <h1 className="text-xl font-bold m-0">Reset password</h1>
          </div>
        </div>
        <p className="text-sm text-[var(--muted)] m-0">Enter a new password for your Xverse account.</p>
        <form className="auth-form" onSubmit={submit}>
          <div className="auth-input-wrap">
            <Lock size={16} className="auth-input-icon" />
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="New password"
            />
          </div>
          <button className="primary-btn auth-submit" type="submit">
            <span>Update password</span>
            <ArrowRight size={16} />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
