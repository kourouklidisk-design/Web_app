import PostCard from '../components/PostCard';
import { useEffect, useState } from 'react';

type Post = {
  id: string;
  content: string;
  author_name?: string;
  created_at?: string;
}

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetch('/api/posts')
      .then(r => r.json())
      .then(d => setPosts(d))
      .catch(() => setPosts([]));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Feed</h1>
      <div className="space-y-4">
        {posts.map(p => <PostCard key={p.id} post={p} />)}
      </div>
    </div>
  );
}
