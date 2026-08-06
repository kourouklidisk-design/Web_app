import type { NextApiRequest, NextApiResponse } from 'next';
import { generateCaption } from '../../lib/openai';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'missing prompt' });

  try {
    const text = await generateCaption(prompt);
    res.status(200).json({ text });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message ?? 'error' });
  }
}
