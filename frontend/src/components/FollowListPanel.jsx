import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import AvatarImage from './AvatarImage';

export default function FollowListPanel({
  open,
  title,
  eyebrow,
  items = [],
  loading,
  searchValue,
  onSearchChange,
  onClose,
  actionLabel,
  actionItemId,
  onAction,
  emptyTitle,
  emptyDescription,
}) {
  const filtered = useMemo(() => {
    const query = searchValue.trim().toLowerCase();
    if (!query) return items;

    return items.filter((item) => {
      const username = (item.username || '').toLowerCase();
      const name = (item.name || '').toLowerCase();
      return username.includes(query) || name.includes(query);
    });
  }, [items, searchValue]);

  return createPortal(
    <AnimatePresence>
      {open ? (
        <>
          <motion.div
            className="follow-panel-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className="follow-panel-drawer glass-card"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="follow-panel-head">
              <div>
                <p className="eyebrow">{eyebrow}</p>
                <h3>{title}</h3>
              </div>
              <button type="button" className="follow-panel-close" onClick={onClose} aria-label={`Close ${title} panel`}>
                <X size={18} />
              </button>
            </div>

            <label className="follow-panel-search" htmlFor="follow-list-search">
              <Search size={15} />
              <input
                id="follow-list-search"
                value={searchValue}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder={`Search ${title.toLowerCase()}`}
              />
            </label>

            <div className="follow-panel-list">
              {loading ? (
                <div className="follow-panel-empty">
                  <p>Loading...</p>
                </div>
              ) : filtered.length ? (
                filtered.map((item) => (
                  <motion.div
                    key={item._id}
                    className="follow-panel-row"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.14 }}
                  >
                    <Link className="follow-panel-user" to={`/profile/${item.username}`} onClick={onClose}>
                      <AvatarImage src={item.avatar} alt={item.username} className="avatar avatar-sm" />
                      <div className="min-w-0">
                        <strong className="block text-sm truncate">{item.name || item.username}</strong>
                        <p className="truncate">@{item.username}</p>
                      </div>
                    </Link>
                    {actionLabel && onAction ? (
                      <button
                        type="button"
                        className="follow-panel-action hover:bg-[var(--glass-03)] transition-colors"
                        onClick={() => onAction(item)}
                        disabled={actionItemId === item._id}
                      >
                        {actionItemId === item._id ? 'Please wait' : actionLabel}
                      </button>
                    ) : null}
                  </motion.div>
                ))
              ) : (
                <div className="follow-panel-empty">
                  <strong>{emptyTitle}</strong>
                  <p>{emptyDescription}</p>
                </div>
              )}
            </div>
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}
