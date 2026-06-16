import { getUserFromRequest } from '@/lib/middleware';
import { getDb } from '@/lib/db';
import { generateContent } from '@/lib/openai';

export async function POST(request) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const db = getDb();
    const currentUser = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);

    // Check generation limits
    const isUnlimited = currentUser.tier === 'pro' || currentUser.tier === 'lifetime';
    if (!isUnlimited && currentUser.generations_used >= 3) {
      return new Response(JSON.stringify({ error: 'Free tier limit reached. Upgrade to Pro for unlimited generations.' }), {
        status: 403,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const { businessName, businessType, location, services, tone } = await request.json();

    if (!businessName || !businessType || !location || !services) {
      return new Response(JSON.stringify({ error: 'All fields are required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const content = await generateContent({ businessName, businessType, location, services, tone });

    // Increment generation count
    db.prepare('UPDATE users SET generations_used = generations_used + 1 WHERE id = ?').run(user.id);

    return new Response(JSON.stringify(content), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Generation error:', error);
    return new Response(JSON.stringify({ error: 'Failed to generate content. Please check your OpenAI API key.' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}