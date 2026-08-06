import Link from 'next/link';

type Props = {
  post: {
    id: string;
    content: string;
    author_name?: string;
    created_at?: string;
  }
}

export default function PostCard({ post }: Props) {
  return (
    <article className="bg-white p-4 rounded shadow-sm">
      <div className="text-sm text-gray-600">{post.author_name ?? 'Anon'} · {post.created_at ? new Date(post.created_at).toLocaleString() : ''}</div>
      <div className="mt-2 text-lg">{post.content}</div>
      <div className="mt-3 flex gap-2">
        <Link href={`/post/${post.id}`} className="text-sm text-blue-600">Open</Link>
      </div>
    </article>
  );
}
