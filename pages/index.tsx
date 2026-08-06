import Link from 'next/link';

export default function Home() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-extrabold mb-4">Moment</h1>
      <p className="text-gray-600 mb-6">Create short AI-powered micro-stories and share viral cards in seconds.</p>

      <div className="flex justify-center gap-3">
        <Link href="/create" className="bg-black text-white px-5 py-3 rounded">Create</Link>
        <Link href="/feed" className="border px-5 py-3 rounded">Browse Feed</Link>
      </div>

      <section className="mt-12 max-w-xl mx-auto text-left">
        <h2 className="text-2xl font-semibold mb-2">How it works</h2>
        <ol className="list-decimal pl-5 text-gray-700">
          <li>Write a prompt or pick a trend</li>
          <li>AI suggests a punchy caption + hashtags</li>
          <li>Generate a share card and post to your social feed</li>
        </ol>
      </section>
    </div>
  );
}
