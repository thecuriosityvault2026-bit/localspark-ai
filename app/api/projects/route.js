import { getUserFromRequest } from '@/lib/middleware';
import { getDb } from '@/lib/db';
import { generateId } from '@/lib/auth';

export async function GET(request) {
  const user = getUserFromRequest(request);
  if (!user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const db = getDb();
  const projects = db.prepare('SELECT id, business_name, business_type, location, tone, created_at FROM projects WHERE user_id = ? ORDER BY created_at DESC').all(user.id);

  return new Response(JSON.stringify({ projects }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function POST(request) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const { businessName, businessType, location, services, tone, content } = await request.json();

    if (!businessName || !content) {
      return new Response(JSON.stringify({ error: 'Business name and content are required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const db = getDb();
    const id = generateId();

    db.prepare('INSERT INTO projects (id, user_id, business_name, business_type, location, services, tone, content) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').run(
      id, user.id, businessName, businessType || '', location || '', services || '', tone || 'professional', content
    );

    return new Response(JSON.stringify({ id, message: 'Project saved' }), {
      status: 201,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Failed to save project' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}