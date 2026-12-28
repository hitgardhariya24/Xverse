import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import api from '../services/api';
import AvatarImage from '../components/AvatarImage';
import { getMediaUrl } from '../utils/media';

export default function StoriesPage() {
  const [stories, setStories] = useState([]);
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);

  const loadStories = async () => {
    const { data } = await api.get('/stories');
    setStories(data.stories || []);
  };

  useEffect(() => {
    loadStories();
  }, []);

  const createStory = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    formData.append('caption', caption);
    if (file) formData.append('storyMedia', file);
    await api.post('/stories', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    setCaption('');
    setFile(null);
    await loadStories();
  };

  return (
    <div className="page-stack">
      <section className="feed-hero glass-card">
        <div>
          <p className="eyebrow">Stories</p>
          <h1>Share moments that disappear in 24 hours.</h1>
          <p className="text-sm text-[var(--muted)] m-0">Story capture and reactions styled for a premium social experience.</p>
        </div>
      </section>

      <section className="composer-card glass-card p-5 rounded-[22px]">
        <form onSubmit={createStory} className="composer-form">
          <input value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Story caption" />
          <input type="file" accept="image/*,video/*" onChange={(event) => setFile(event.target.files?.[0] || null)} />
          <button className="primary-btn" type="submit">
            <Sparkles size={16} />
            <span>Share story</span>
          </button>
        </form>
      </section>

      <div className="story-grid">
        {stories.map((story) => (
          <motion.article
            key={story._id}
            className="panel-card glass-card story-card"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.16 }}
          >
            <div className="profile-line">
              <div className="story-ring">
                <AvatarImage src={story.author?.avatar} alt={story.author?.username} className="avatar avatar-sm" />
              </div>
              <div>
                <strong>@{story.author?.username}</strong>
                <p>{story.caption}</p>
              </div>
            </div>
            {story.media?.type === 'video' ? (
              <video controls src={getMediaUrl(story.media?.url)} className="post-media rounded-2xl" />
            ) : (
              <img src={getMediaUrl(story.media?.url)} alt="story" className="post-media rounded-2xl" />
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}
