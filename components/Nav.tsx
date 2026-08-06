import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="bg-white border-b">
      <div className="max-w-3xl mx-auto flex items-center justify-between p-4">
        <Link href="/" className="font-bold text-xl">Moment</Link>
        <div className="flex gap-3 items-center">
          <Link href="/feed" className="text-sm text-gray-600">Feed</Link>
          <Link href="/create" className="bg-[#111827] text-white px-3 py-1 rounded text-sm">Create</Link>
        </div>
      </div>
    </nav>
  );
}
