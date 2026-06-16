import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateContent({ businessName, businessType, location, services, tone }) {
  const prompt = `Generate complete marketing content for a local business with these details:
Business Name: ${businessName}
Business Type: ${businessType}
Location: ${location}
Services: ${services}
Tone: ${tone}

Return ONLY valid JSON with these keys:
- hero: Homepage hero section headline and subheadline (2-3 sentences)
- about: About the business section (3-4 sentences)
- services: Array of 3 objects, each with { title, description, key_points[] }
- faq: Array of 4-5 objects, each with { question, answer }
- gbp_description: Google Business Profile description (max 750 characters)
- facebook_posts: Array of 5 post ideas, each with { headline, body }
- review_replies: Array of 5 review reply templates, each with { scenario, reply }`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'You are a professional marketing copywriter specializing in local business content. You always respond with valid JSON only, no markdown formatting.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 3000,
  });

  const text = response.choices[0]?.message?.content || '{}';
  
  // Try to parse as JSON, handling potential markdown wrapping
  try {
    const cleaned = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    return JSON.parse(cleaned);
  } catch {
    // If parsing fails, return a structured error
    return {
      hero: `Welcome to ${businessName} – Your Trusted ${businessType} in ${location}`,
      about: `At ${businessName}, we are dedicated to providing exceptional ${businessType} services to the ${location} community. Our team brings years of experience and a passion for excellence to every project we undertake.`,
      services: [
        { title: 'Professional Service', description: `Expert ${businessType} services tailored to your needs.`, key_points: ['Quality assured', 'Professional team', 'Customer focused'] },
        { title: 'Custom Solutions', description: 'Personalized approaches for every unique situation.', key_points: ['Tailored to you', 'Flexible options', 'Proven results'] },
        { title: 'Ongoing Support', description: 'We stand by our work with dedicated after-service support.', key_points: ['24/7 availability', 'Quick response', 'Satisfaction guaranteed'] },
      ],
      faq: [
        { question: 'What services do you offer?', answer: `We offer comprehensive ${businessType} services including ${services}.` },
        { question: 'Where are you located?', answer: `We proudly serve the ${location} area and surrounding communities.` },
        { question: 'How can I get started?', answer: 'Simply contact us through our website or give us a call to schedule a consultation.' },
        { question: 'What are your business hours?', answer: 'We are open Monday through Friday from 9 AM to 6 PM, with weekend appointments available upon request.' },
      ],
      gbp_description: `${businessName} is your premier choice for ${businessType} services in ${location}. We specialize in ${services}. Contact us today to learn more!`,
      facebook_posts: [
        { headline: 'Welcome!', body: `Welcome to ${businessName}! We're excited to serve the ${location} community.` },
        { headline: 'Why Choose Us', body: `Looking for top-quality ${businessType} services in ${location}? Look no further!` },
        { headline: 'Customer Spotlight', body: 'We love hearing from our satisfied customers! Read their stories.' },
        { headline: 'Tips & Tricks', body: 'Here are our top tips for getting the most out of your services.' },
        { headline: 'Special Offer', body: 'New customers get a special discount on their first service. Call today!' },
      ],
      review_replies: [
        { scenario: '5-star positive review', reply: `Thank you so much for your kind words! We're thrilled you had a great experience with ${businessName}.` },
        { scenario: '4-star good review with minor suggestion', reply: 'Thank you for your feedback! We appreciate your input and will use it to improve.' },
        { scenario: '3-star neutral review', reply: 'Thank you for your honest feedback. We would love the opportunity to address your concerns.' },
        { scenario: '2-star negative review', reply: 'We apologize for your experience. Please contact us directly so we can make things right.' },
        { scenario: '1-star complaint review', reply: 'We are very sorry to hear about your experience. We take this seriously and would like to discuss it further.' },
      ],
    };
  }
}