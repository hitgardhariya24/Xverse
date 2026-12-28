import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="auth-screen">
      <motion.div
        className="auth-panel glass-card max-w-md text-center items-center"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.24 }}
      >
        <div className="brand-mark brand-mark-large">X</div>
        <span className="eyebrow mt-2">404</span>
        <h1 className="text-2xl font-bold m-0">Page not found</h1>
        <p className="text-sm text-[var(--muted)] m-0">
          The page you requested does not exist or may have been moved.
        </p>
        <div className="flex gap-3 mt-2">
          <Link to="/" className="primary-btn">
            <Home size={16} />
            Go home
          </Link>
          <Link to="/explore" className="ghost-btn">
            <Compass size={16} />
            Explore
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
