import { verifyToken } from './auth';
import { getDb } from './db';

export function getUserFromRequest(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  const decoded = verifyToken(token);
  if (!decoded) return null;

  const db = getDb();
  const user = db.prepare('SELECT id, email, name, tier, generations_used, created_at FROM users WHERE id = ?').get(decoded.id);
  return user || null;
}

export function requireAuth(handler) {
  return async (request, context) => {
    const user = getUserFromRequest(request);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return handler(request, context, user);
  };
}