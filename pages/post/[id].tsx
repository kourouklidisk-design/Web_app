import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function PostPage() {
  const router = useRouter();
  const { id } = router.query;
  const [post, setPost] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/posts/${id}`)
      .then(r => r.json())
      .then(d => setPost(d))
      .catch(() => {});
  }, [id]);

  if (!post) return <div>Loading…</div>;

  return (
    <div>
      <h1 className="text-xl font-bold mb-2">Post</h1>
      <div className="bg-white p-4 rounded shadow">
        <div className="text-gray-600 text-sm">by {post.author_name ?? 'Anon'}</div>
        <div className="mt-2 text-lg">{post.content}</div>
        <div className="mt-4">
          <a className="text-blue-600" href={`/api/og?text=${encodeURIComponent(post.content)}`} target="_blank" rel="noreferrer">Share Card</a>
        </div>
      </div>
    </div>
  );
}
