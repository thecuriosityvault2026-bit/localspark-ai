# LocalSpark AI

Generate professional website copy, service pages, FAQs, Google Business descriptions, review responses, and social media content for local businesses using AI.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your OpenAI and Stripe keys (see below)

# 3. Run the development server
npm run dev
# Open http://localhost:3000
```

## Prerequisites

- **Node.js 18+** (check with `node --version`)
- **OpenAI API key** — [Get one here](https://platform.openai.com/api-keys)
- **Stripe account** — [Sign up free](https://dashboard.stripe.com/register)

## Setup Instructions

### 1. Get API Keys

**OpenAI:**
1. Go to https://platform.openai.com/api-keys
2. Click "Create new secret key"
3. Copy the key starting with `sk-...`

**Stripe:**
1. Go to https://dashboard.stripe.com/test/apikeys
2. Copy the **Publishable key** (`pk_test_...`)
3. Copy the **Secret key** (`sk_test_...`)

### 2. Configure Environment

Edit `.env.local` and fill in your keys:

```env
OPENAI_API_KEY=sk-your-real-key-here
STRIPE_SECRET_KEY=sk_test_your_real_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_real_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret
JWT_SECRET=pick-a-random-string-here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Set Up Stripe Products

For payments to work, create two products in Stripe:

1. Go to https://dashboard.stripe.com/test/products
2. Create **Product 1 — Pro Monthly:**
   - Name: "LocalSpark AI Pro Monthly"
   - Price: $19.00 / month (recurring)
   - Copy the Price ID (looks like `price_1...`)
3. Create **Product 2 — Lifetime Access:**
   - Name: "LocalSpark AI Lifetime Access"
   - Price: $49.00 (one-time)
   - Copy the Price ID

Then set these price IDs in `app/api/create-checkout-session/route.js` (replace the hardcoded amounts with Stripe Price IDs) OR update the price amounts in the route file.

### 4. Set Up Stripe Webhook (for production)

For payment confirmation to work:
1. Install the Stripe CLI: `brew install stripe/stripe-cli/stripe`
2. Forward webhooks: `stripe listen --forward-to localhost:3000/api/webhook`
3. Copy the webhook signing secret (`whsec_...`) to your `.env.local` as `STRIPE_WEBHOOK_SECRET`

### 5. Run the App

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use the App

### 1. Sign Up
- Click "Sign Up Free" in the top navigation
- Enter your name, email, and password
- You'll be logged in automatically

### 2. Generate Content
- Click "New Generation" on the dashboard
- Fill in the form:
  - **Business Name** (e.g., "Main Street Bakery")
  - **Business Type** (e.g., "Bakery", "Plumber", "Yoga Studio")
  - **Location** (e.g., "Austin, TX")
  - **Services Offered** (list the services you provide)
  - **Tone** (choose: Professional, Friendly, Witty, Luxurious, or Casual)
- Click "Generate Content"
- Wait ~5-10 seconds for AI to create your content

### 3. Review Generated Content
Content is organized into 7 tabs:
- **Hero Section** — Homepage headline and subheadline
- **About Us** — Business description and story
- **Services** — 3 service cards with descriptions and key points
- **FAQ** — 4-5 common questions with answers
- **GBP Description** — Google Business Profile description
- **Facebook Posts** — 5 social media post ideas
- **Review Replies** — 5 review response templates

### 4. Use Your Content
- **Copy** any section individually by hovering and clicking "Copy"
- **Copy All** to copy everything at once
- **Download PDF** to save all content as a formatted document
- **Save Project** to save it to your dashboard

### 5. Manage Projects
- View all saved projects on your **Dashboard**
- Click any project to view its full content
- Download PDFs from saved projects
- Free tier: 3 generations total
- Pro ($19/mo) and Lifetime ($49): unlimited generations

## Tech Stack

- **Next.js 14** (App Router) — Frontend + API routes
- **SQLite** (better-sqlite3) — Database
- **Tailwind CSS** — Styling
- **JWT + bcrypt** — Authentication
- **OpenAI API** (gpt-4o-mini) — Content generation
- **Stripe** — Payments
- **jsPDF** — PDF export

## Project Structure

```
localspark-ai/
├── app/                          # Next.js App Router pages
│   ├── page.js                   # Landing page
│   ├── layout.js                 # Root layout with nav/footer
│   ├── globals.css               # Tailwind imports
│   ├── login/page.js             # Login form
│   ├── signup/page.js            # Signup form
│   ├── dashboard/page.js         # User dashboard + project list
│   ├── generator/page.js         # Content generator form + results
│   ├── pricing/page.js           # Pricing tiers
│   ├── privacy/page.js           # Privacy policy
│   ├── terms/page.js             # Terms of service
│   ├── project/[id]/page.js      # View saved project
│   └── api/                      # API routes
│       ├── auth/signup/route.js
│       ├── auth/login/route.js
│       ├── user/route.js
│       ├── generate/route.js
│       ├── projects/route.js
│       ├── projects/[id]/route.js
│       ├── create-checkout-session/route.js
│       └── webhook/route.js
├── lib/                          # Shared utilities
│   ├── db.js                     # SQLite database setup
│   ├── auth.js                   # JWT + bcrypt helpers
│   ├── openai.js                 # OpenAI client
│   ├── stripe.js                 # Stripe client
│   └── middleware.js             # Auth middleware
├── .env.local.example            # Environment template
├── .gitignore
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── jsconfig.json                 # @/ path alias
```

## API Reference

| Method | Route | Description | Auth |
|--------|-------|-------------|------|
| POST | `/api/auth/signup` | Create account | No |
| POST | `/api/auth/login` | Log in | No |
| GET | `/api/user` | Get current user | Yes |
| POST | `/api/generate` | Generate content | Yes |
| GET | `/api/projects` | List projects | Yes |
| POST | `/api/projects` | Save project | Yes |
| GET | `/api/projects/[id]` | Get project | Yes |
| DELETE | `/api/projects/[id]` | Delete project | Yes |
| POST | `/api/create-checkout-session` | Create Stripe checkout | Yes |
| POST | `/api/webhook` | Stripe webhook | No (signed) |

## Deployment (Vercel)

1. Push this repo to GitHub
2. Go to https://vercel.com/new
3. Import the repository
4. Add environment variables:
   - `OPENAI_API_KEY`
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_WEBHOOK_SECRET`
   - `JWT_SECRET`
   - `NEXT_PUBLIC_APP_URL` = your Vercel domain
5. Deploy
6. Update Stripe webhook endpoint to point to your Vercel URL

The SQLite database is file-based — for production, consider migrating to a hosted database like Turso or Supabase.

## Free Tier

- 3 content generations per account
- Upgrade to Pro ($19/month) or Lifetime ($49 one-time) for unlimited use
- Free tier limit is enforced server-side

## License

Private — All rights reserved.