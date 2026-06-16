import { getUserFromRequest } from '@/lib/middleware';
import { getDb } from '@/lib/db';
import stripe from '@/lib/stripe';

export async function POST(request) {
  try {
    const user = getUserFromRequest(request);
    if (!user) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const { priceId } = await request.json();

    const priceMap = {
      pro_monthly: { price: 'price_pro_monthly', mode: 'subscription' },
      lifetime: { price: 'price_lifetime', mode: 'payment' },
    };

    const config = priceMap[priceId];
    if (!config) {
      return new Response(JSON.stringify({ error: 'Invalid price ID' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const db = getDb();
    const currentUser = db.prepare('SELECT * FROM users WHERE id = ?').get(user.id);

    const session = await stripe.checkout.sessions.create({
      mode: config.mode,
      payment_method_types: ['card'],
      customer_email: currentUser.email,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: priceId === 'pro_monthly' ? 'LocalSpark AI Pro Monthly' : 'LocalSpark AI Lifetime Access',
              description: priceId === 'pro_monthly'
                ? 'Unlimited content generations, project saving, and PDF downloads'
                : 'Lifetime access to all LocalSpark AI features, no recurring fees',
            },
            unit_amount: priceId === 'pro_monthly' ? 1900 : 4900,
            recurring: priceId === 'pro_monthly' ? { interval: 'month' } : undefined,
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/pricing?canceled=true`,
      metadata: {
        userId: user.id,
        tier: priceId === 'pro_monthly' ? 'pro' : 'lifetime',
      },
    });

    return new Response(JSON.stringify({ url: session.url }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return new Response(JSON.stringify({ error: 'Failed to create checkout session' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}