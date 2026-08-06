import { useState } from 'react';

export default function Create() {
  const [prompt, setPrompt] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setResult(data.text);
    } catch (err) {
      setResult('Error generating suggestion');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Create</h1>
      <form onSubmit={handleGenerate} className="space-y-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Write a short scene, meme idea, or challenge text..."
          className="w-full p-3 border rounded h-32"
        />
        <div className="flex gap-2">
          <button className="bg-black text-white px-4 py-2 rounded" disabled={loading}>
            {loading ? 'Generating…' : 'AI Suggestion'}
          </button>
        </div>
      </form>

      {result && (
        <div className="mt-6">
          <h2 className="font-medium">Suggestion</h2>
          <div className="mt-2 p-4 bg-white rounded shadow-sm">
            <div className="text-lg">{result}</div>
            <div className="mt-3 flex gap-2">
              <a className="text-sm text-blue-600" href={`/api/og?text=${encodeURIComponent(result)}`} target="_blank" rel="noreferrer">Open Share Card</a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
