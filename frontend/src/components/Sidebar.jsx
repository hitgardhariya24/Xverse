import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettingsPanel } from '../context/SettingsContext';
import { motion } from 'framer-motion';
import AvatarImage from './AvatarImage';
import {
  House,
  Compass,
  Bell,
  MessageCircle,
  UserRound,
  Settings,
} from 'lucide-react';

export default function Sidebar({ unreadCount = 0, onOpenNotifications, className = '' }) {
  const { user } = useAuth();
  const { openPanel } = useSettingsPanel();

  const navItems = [
    { to: '/', label: 'Home', icon: House },
    { to: '/explore', label: 'Explore', icon: Compass },
    { to: '/notifications', label: 'Notifications', icon: Bell, action: onOpenNotifications, badge: unreadCount },
    { to: '/messages', label: 'Chat', icon: MessageCircle },
    { to: `/profile/${user?.username || 'profile'}`, label: 'Profile', icon: UserRound },
    { label: 'Settings', icon: Settings, action: openPanel },
  ];

  return (
    <aside className={`sidebar ${className}`.trim()}>
      <Link to="/" className="sidebar-brand">
        <span className="brand-mark sidebar-brand-mark">X</span>
        <div>
          <strong>Xverse</strong>
        </div>
      </Link>

      <nav className="nav-list" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div key={item.label} whileHover={{ x: 3 }} transition={{ duration: 0.15 }}>
              {item.action ? (
                <button type="button" className="nav-link nav-link-button" onClick={item.action}>
                  <span className="nav-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2.1} />
                    {item.badge > 0 ? <span className="nav-unread-dot" /> : null}
                  </span>
                  <span>{item.label}</span>
                </button>
              ) : (
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                  {({ isActive }) => (
                    <>
                      {isActive ? (
                        <motion.span
                          layoutId="sidebar-active-pill"
                          className="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      ) : null}
                      <span className="nav-icon" aria-hidden="true">
                        <Icon size={20} strokeWidth={isActive ? 2.4 : 2} />
                      </span>
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              )}
            </motion.div>
          );
        })}
      </nav>

      <div className="sidebar-spacer" />

      {user ? (
        <Link to={`/profile/${user.username}`} className="sidebar-user-chip">
          <AvatarImage src={user.avatar} alt={user.username} className="avatar avatar-sm" />
          <div className="sidebar-user-meta">
            <strong>{user.name || user.username}</strong>
            <span>@{user.username}</span>
          </div>
        </Link>
      ) : null}
    </aside>
  );
}
