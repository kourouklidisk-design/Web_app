import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  if (!id) return res.status(400).end();

  const { data, error } = await supabase
    .from('posts')
    .select('*, users(name) as author_name')
    .eq('id', id)
    .single();

  if (error) return res.status(500).json({ error: error.message });

  const normalized = {
    ...data,
    author_name: data?.author_name?.name ?? null
  };

  res.status(200).json(normalized);
}
