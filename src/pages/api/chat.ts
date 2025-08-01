import type { NextApiRequest, NextApiResponse } from 'next';
import { OpenAI } from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<{ reply: string }>
) {
  const { prompt } = req.body;
  if (typeof prompt !== 'string') {
    res.status(400).json({ reply: 'Invalid input' });
    return;
  }

  const chat = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }]
  });

  const reply = chat.choices?.[0]?.message?.content ?? '';
  res.status(200).json({ reply });
}
