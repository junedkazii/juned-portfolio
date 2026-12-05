// ─────────────────────────────────────────────────────────────
// TEXT FOR THE EXTRA PAGES: case studies, services details and tools.
// Your main text (prices, links, ship log) is still in data.js.
// ─────────────────────────────────────────────────────────────
import { links } from './data';

// Opens WhatsApp with a ready-made message.
export function waLink(message) {
  const base = String(links.whatsapp || '').split('?')[0];
  return `${base}?text=${encodeURIComponent(message)}`;
}

// ───────── Case studies (/work/dueblink, /work/offboardpro) ─────────
export const caseStudies = {
  dueblink: {
    name: 'DueBlink',
    tagline: 'A payment follow-up SaaS that helps agencies, studios and consultants get paid on time, with one-tap client replies.',
    url: 'https://dueblink.com',
    domain: 'dueblink.com',
    role: 'Solo founder, designer and developer',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Vercel', 'OpenAI', 'Gmail API', 'Razorpay', 'Dodo Payments', 'Resend', 'Upstash'],
    images: [
      { label: 'Landing page', src: '/dueblink-landing.png', path: '' },
      { label: 'Dashboard', src: '/dueblink-dashboard.png', path: '/dashboard' },
      { label: 'Mobile app', src: '/dueblink-mobile.png', path: '/dashboard', mobile: true },
    ],
    problem:
      "Small agencies don't lose money because clients refuse to pay. They lose it because nobody follows up. Invoicing tools only chase their own bills, and ChatGPT forgets. I wanted a tool that tracks every pending payment, follows up on time, and makes it easy for the client to answer.",
    built: [
      'Send from your own Gmail: Pro users connect Gmail once and reminders go from their own address, with send-only access, verified by Google',
      'A smart schedule: a friendly heads-up 3 days before the due date, then reminders on day 0, 7 and 14, firmer each time and never sent twice',
      'A Pay or Reply page: clients pay, promise a date, say they have paid or report a problem in one tap, with no login',
      'Reminders that pause when a client promises a date, and start again if the date is missed',
      'Blink, an AI writer for each client\'s stage in English, Hinglish, Hindi and Marathi, with one-tap edits, plus an AI chat that answers visitor questions',
      'Professional emails with a summary box and a Pay Now button; Pro users can hide DueBlink branding',
      'A Today list and a Stalled stage that show who to chase and what to do when a client goes silent',
      'Ask Blink on the dashboard: today\'s priorities, overdue clients, a money summary and a ready follow-up for your top client',
      'Payments in India and worldwide: Razorpay and Dodo Payments, in 8 currencies',
      'A mobile-first app you can install, with an app-style bottom bar',
      'Free tools, guides and structured data for search and AI-search visibility',
    ],
    hard: [
      {
        title: 'Gmail sending that passed Google\'s verification',
        text: 'Google sign-in written by hand with send-only access, tokens encrypted (AES-256-GCM) in a server-only store, and Google\'s app verification passed.',
      },
      {
        title: 'Two payment systems, both verified on the server',
        text: 'Razorpay for Indian customers, checked by signature with replayed orders blocked, and Dodo Payments for international ones, confirmed by webhook. Nobody can unlock Pro by faking a request in the browser.',
      },
      {
        title: 'A public reply page that stays safe without a login',
        text: "Each reminder has a private link with a random code, rate limits and no search indexing. The client's answer directly pauses, restarts or stops the reminders.",
      },
      {
        title: 'Paid features that users cannot unlock themselves',
        text: 'Database rules stop anyone from making themselves Pro or resetting their own AI usage.',
      },
      {
        title: 'AI features with cost limits',
        text: "The AI writer has usage limits per user, so a single heavy user can't run up a surprise OpenAI bill.",
      },
      {
        title: 'Reminders that never skip or repeat',
        text: 'Scheduled emails fire on the right day, in order, and never twice. Hindi, Marathi and ₹ show correctly, even in the subject line.',
      },
      {
        title: 'A false phishing flag on my own domain',
        text: 'Browsers started blocking the site with a phishing warning. I tracked down the cause, fixed it and got the domain cleared, which is exactly the kind of launch problem founders get stuck on.',
      },
    ],
    outcome:
      'Live at dueblink.com and taking payments. I built everything solo: product, UX and UI design, full-stack development, AI prompt design, Google verification, payments, SEO and launch.',
  },
  offboardpro: {
    name: 'OffboardPro',
    tagline: 'Client offboarding for freelancers and agencies: never forget to remove access again.',
    url: 'https://offboardpro.com',
    domain: 'offboardpro.com',
    role: 'Solo founder: design, code, launch',
    stack: ['Next.js', 'TypeScript', 'Firebase Auth', 'Firestore', 'Tailwind CSS', 'jsPDF', 'Vercel'],
    images: [
      { label: 'Landing page', src: '/offboardpro-landing.png', path: '' },
      { label: 'Dashboard', src: '/offboardpro-dashboard.png', path: '/dashboard' },
    ],
    problem:
      "When a project ends, freelancers and agencies still have access to the client's ad accounts, analytics, hosting and code. Forgetting to remove it is a security risk and looks unprofessional. Most people track this in their head, or not at all.",
    built: [
      'Client and project tracking with statuses: Active, Ending soon, Offboarding, Ready to close, Closed',
      'Step-by-step access-removal checklists for 196 tools across 21 categories',
      'One-click templates for web development, marketing, SEO, design and social media agencies',
      'Deadline alerts and a live "Needs your attention" list',
      'A security rating (Secured, Warning, At risk) based on overdue access',
      'An activity timeline for every client',
      'PDF and CSV reports to hand to clients',
      'Dark mode that remembers your choice',
    ],
    hard: [
      {
        title: 'Turning 196 tools into clear checklists',
        text: 'Every tool removes access differently. I organised them into 21 categories, each with its own steps, so the app always knows what to tick off for any project.',
      },
      {
        title: 'Knowing what needs attention, automatically',
        text: 'The dashboard works out which clients are overdue, ready to close or ending soon from dates and task progress, and puts the most urgent first.',
      },
      {
        title: 'Mobile-friendly controls',
        text: "Phones open their own plain picker for standard dropdowns, which didn't match the app. I built custom dropdowns that look and work the same everywhere.",
      },
      {
        title: 'Reports clients can keep',
        text: 'One click turns an offboarding into a clean PDF or CSV, proof that access was removed properly.',
      },
    ],
    outcome:
      'Live at offboardpro.com, a SaaS I built and launched solo. It shows I can model complex real-world workflows, not just simple forms.',
  },
  sirathub: {
    name: 'SiratHub',
    tagline: 'A free Islamic website for Muslims everywhere: prayer times, Qibla, duas and guides, in 4 languages.',
    url: 'https://sirathub.com',
    domain: 'sirathub.com',
    role: 'Side project: idea, design, code, content and launch',
    stack: ['Python (own site generator)', 'HTML, CSS, JavaScript', 'WebGL', 'Service worker (PWA)', 'Cloudflare Pages', 'GitHub'],
    images: [
      { label: 'Home page', src: '/sirathub-landing.png', path: '' },
      { label: 'Duas', src: '/sirathub-duas.png', path: '/duas' },
      { label: 'Urdu version', src: '/sirathub-urdu.png', path: '/ur/' },
      { label: 'Mobile', src: '/sirathub-mobile.png', path: '', mobile: true },
    ],
    problem:
      "Most Islamic websites are slow, full of ads, or don't say where their information comes from. Many Muslims in India also read Urdu or Hindi more easily than English. I wanted one calm, free place for daily practice where every answer is linked to its source.",
    built: [
      'Prayer times for any city, with a live countdown to the next prayer',
      'A Qibla compass and Qibla direction tool',
      'Daily duas and adhkar in Arabic, with transliteration, meaning and the hadith reference',
      'Step-by-step guides: how to pray, wudu and ghusl, Hajj and Umrah',
      'Free tools: zakat calculator, tasbih counter and a kids section',
      'The whole site in English, Urdu, Hindi and Arabic',
      '3D Makkah and Madinah on the home page that you can turn',
      'Installable as an app, and works offline',
    ],
    hard: [
      {
        title: 'Four languages, two directions',
        text: 'Urdu and Arabic read right to left, so every layout had to flip cleanly. I built a translation system into my own site generator, so each page is written once and built in all four languages.',
      },
      {
        title: '3D scenes with no libraries',
        text: 'I wrote the Makkah and Madinah scenes directly in WebGL to keep the site fast. Some phones drop the 3D context in the background, so the scene now recovers by itself instead of going blank.',
      },
      {
        title: 'Getting every dua exactly right',
        text: 'Religious text has to be correct. I checked the duas against their hadith sources, linked each one to its reference, and added an Arabic font that shows every mark clearly.',
      },
      {
        title: 'Fast and usable offline',
        text: 'A service worker saves the pages and fonts, so prayer times and duas still open with a weak or no connection.',
      },
    ],
    outcome:
      'Live at sirathub.com, deployed from GitHub to Cloudflare Pages. Free for everyone, with no paywalls.',
  },
};

// ───────── Services page (/services) ─────────
// Extra detail for each package. Prices and short descriptions come from data.js.
export const serviceDetails = {
  'SaaS MVP': {
    bestFor: 'Founders with an idea who want a real, working product to show users and investors.',
    included: [
      'Landing page that explains your product',
      'Sign-up and login, including Google sign-in',
      'Your dashboard and one core feature',
      'Database and secure access rules',
      'Payments with Razorpay, Stripe or Dodo',
      'Deployed live on your own domain',
      'Basic analytics, so you can see who signs up',
    ],
    notIncluded: ['Native iOS or Android apps', 'Complex integrations beyond the core feature', 'Ongoing marketing'],
  },
  'Payments setup': {
    bestFor: 'Apps that are ready to charge money but payments are missing or half-working.',
    included: [
      'Checkout with Razorpay, Stripe or Dodo Payments',
      'Webhooks verified on the server',
      'Subscription status in your database (active, cancelled, failed)',
      'Pricing page and upgrade flow',
      'Testing in test mode, then switching to live',
    ],
    notIncluded: ['Payment gateway approval itself (that is between you and the gateway)', 'Accounting or tax filing'],
  },
  'AI feature': {
    bestFor: 'Products that want a chatbot, AI writer or assistant without a scary API bill.',
    included: [
      'A chatbot, AI writer or assistant inside your app',
      'Prompts tuned for your use case',
      'Usage limits per user, so costs stay predictable',
      'API keys kept safely on the server',
    ],
    notIncluded: ['Training custom AI models', 'The AI provider bill (paid on your own account)'],
  },
  'Landing page': {
    bestFor: 'New products and services that need a fast, clear page that turns visitors into sign-ups.',
    included: [
      'A fast Next.js page, mobile first',
      'Clear copy structure: problem, solution, proof, call to action',
      'SEO basics: titles, descriptions, share image',
      'Analytics events on your main buttons',
    ],
    notIncluded: ['Copywriting from scratch (I help shape yours)', 'Paid ads'],
  },
  'Fix and launch': {
    bestFor: 'Apps that are almost done but stuck before going live.',
    included: [
      'Bug fixes on your existing app',
      'Custom domain and HTTPS',
      'Email setup so messages stop landing in spam',
      'Google login on your own domain',
      'Speed and analytics checks',
    ],
    notIncluded: ['Rebuilding the whole app', 'New features (quoted separately)'],
  },
  'AI app rescue': {
    bestFor: 'Apps built with Lovable, Bolt, Emergent or Replit that work in the demo but break in real life.',
    included: [
      'A review of your code and what is broken',
      'Payments fixed and verified on the server',
      'Database rules and exposed keys locked down',
      'Moved to your own hosting and GitHub',
      'Domain and emails connected',
    ],
    notIncluded: ['Unlimited new features', 'Keeping the AI builder subscription'],
  },
  'Monthly care': {
    bestFor: 'Live products that need someone reliable to call when something breaks.',
    included: ['Small changes and fixes every month', 'Dependency and security updates', 'Quick help when something breaks'],
    notIncluded: ['Big new features (quoted separately)'],
  },
};

// ───────── Free tools (/tools) ─────────
export const tools = [
  {
    slug: 'mvp-cost-calculator',
    name: 'SaaS MVP cost calculator',
    short: 'Pick your features and get a price and timeline in seconds.',
    label: 'Planning',
  },
  {
    slug: 'payment-fee-calculator',
    name: 'Payment gateway fee calculator',
    short: 'See what Razorpay, Stripe and Dodo Payments really take from each sale.',
    label: 'Payments',
  },
  {
    slug: 'launch-checklist',
    name: 'Launch readiness checklist',
    short: '24 checks across domain, emails, payments and security, with a live score.',
    label: 'Launch',
  },
  {
    slug: 'ai-app-rescue-check',
    name: 'AI app rescue check',
    short: 'Built with Lovable, Bolt or Emergent? Find out what is likely broken.',
    label: 'AI-built apps',
  },
];

// ───── "Built it with AI?" section (home + services). Edit any time. ─────
export const aiBuilders = {
  label: 'Lovable, Bolt, Emergent, Replit',
  title: [{ t: 'Built it with AI? ' }, { t: "Here's what usually breaks.", em: true }],
  intro:
    'AI app builders are great for a first version. You can have a working demo in a day, and that is the right way to test an idea. The trouble starts when real users and real money arrive.',
  fair: 'I use AI every day too. The difference is that I read and own the code, so I can fix what the AI gets wrong.',
  problems: [
    {
      title: 'The demo works, the business doesn’t',
      text: 'The first 80% is fast. The last 20% is what makes money: payments confirmed on the server, failed payments, refunds, your own domain.',
      fix: 'I finish the last 20% properly.',
    },
    {
      title: 'Security holes',
      text: 'Open database rules let any user read other users’ data. API keys sit in the browser where anyone can copy them. Researchers have found hundreds of AI-built apps leaking data this way.',
      fix: 'I lock down the database and move keys to the server.',
    },
    {
      title: 'The prompt loop',
      text: 'Fix one thing, two others break. Hours and credits go in circles because nobody can read what changed.',
      fix: 'I fix it in the code, once.',
    },
    {
      title: 'Nobody to call',
      text: 'When payments stop at 2 AM, there is no developer. Just you and a chatbot.',
      fix: 'You get a real person who knows your app.',
    },
    {
      title: 'Hidden costs and lock-in',
      text: 'Credits and plans add up, and your app is tied to their hosting. Moving out later is hard.',
      fix: 'Your code on your GitHub, your hosting, your accounts.',
    },
    {
      title: 'Hard to grow',
      text: 'Messy code makes every new feature slower and riskier as the app gets bigger.',
      fix: 'Clean structure that’s easy to build on.',
    },
  ],
};
