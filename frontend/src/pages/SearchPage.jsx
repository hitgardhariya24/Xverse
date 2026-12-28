import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronRight } from 'lucide-react';
import api from '../services/api';
import PostCard from '../components/PostCard';
import AvatarImage from '../components/AvatarImage';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [hashtags, setHashtags] = useState([]);
  const [suggestions, setSuggestions] = useState({ users: [], posts: [], hashtags: [] });

  useEffect(() => {
    const timeout = setTimeout(async () => {
      if (!query.trim()) return;
      const [userRes, postRes, tagRes, suggestionRes] = await Promise.all([
        api.get('/search/users', { params: { q: query } }),
        api.get('/search/posts', { params: { q: query } }),
        api.get('/search/hashtags', { params: { q: query } }),
        api.get('/search/suggestions', { params: { q: query } }),
      ]);
      setUsers(userRes.data.users || []);
      setPosts(postRes.data.posts || []);
      setHashtags(tagRes.data.hashtags || []);
      setSuggestions(suggestionRes.data.suggestions || { users: [], posts: [], hashtags: [] });
    }, 350);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="page-stack">
      <section className="feed-hero glass-card">
        <div>
          <p className="eyebrow">Search</p>
          <h1>Find people, posts, and trending hashtags.</h1>
          <p className="text-sm text-[var(--muted)] m-0">Premium discovery with smooth suggestions and clean search results.</p>
        </div>
      </section>

      <div className="explore-search-wrapper">
        <Search size={20} className="explore-search-icon" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search users, posts, hashtags"
          className="explore-search-input"
        />
      </div>

      {query ? (
        <>
          <section className="panel-card glass-card">
            <h3 className="text-base font-semibold mt-0 mb-3">Suggested users</h3>
            <div className="flex flex-col gap-2">
              {users.map((user) => (
                <Link
                  key={user._id}
                  to={`/profile/${user.username}`}
                  className="flex items-center justify-between gap-3 p-2.5 rounded-2xl hover:bg-[var(--glass-02)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <AvatarImage src={user.avatar} alt={user.username} className="avatar avatar-sm" />
                    <div className="min-w-0">
                      <strong className="block text-sm truncate">{user.name}</strong>
                      <small className="text-xs text-[var(--muted)]">@{user.username}</small>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-[var(--muted)]" />
                </Link>
              ))}
            </div>
          </section>
          <section className="panel-card glass-card">
            <h3 className="text-base font-semibold mt-0 mb-3">Hashtags</h3>
            <div className="chips-row">
              {hashtags.map((tag) => (
                <span key={tag} className="chip">#{tag}</span>
              ))}
            </div>
          </section>
          {posts.map((post) => <PostCard key={post._id} post={post} />)}
        </>
      ) : (
        <section className="panel-card glass-card">
          <h3 className="text-base font-semibold mt-0 mb-1">Suggestions</h3>
          <p className="muted m-0 text-sm">Start typing to search users, posts, and hashtags.</p>
        </section>
      )}
    </div>
  );
}
