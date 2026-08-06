import type { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '../../../lib/supabaseClient';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('posts')
      .select('id, content, created_at, users(name) as author_name')
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) return res.status(500).json({ error: error.message });
    // supabase returns nested objects for joined columns; normalize for frontend
    const mapped = (data || []).map((row: any) => ({
      id: row.id,
      content: row.content,
      created_at: row.created_at,
      author_name: row.author_name?.name ?? null
    }));
    return res.status(200).json(mapped);
  }

  if (req.method === 'POST') {
    const { content, author_id } = req.body;
    const { data, error } = await supabase
      .from('posts')
      .insert([{ content, author_id }])
      .select()
      .single();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(201).json(data);
  }

  res.setHeader('Allow', 'GET,POST');
  res.status(405).end();
}
