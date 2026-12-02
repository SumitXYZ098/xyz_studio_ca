export const HOME_GOALS = [
  {
    id: "calls",
    label: "More phone calls & quotes",
    sub: "We build fast websites, rank you on Google Maps, and make sure ChatGPT and Google AI recommend you when locals search.",
    cta: "Get more calls & quotes",
  },
  {
    id: "ai",
    label: "Show up on Google & ChatGPT",
    sub: "SEO, local SEO, AEO and GEO so customers find you whether they search Google, check Maps or ask an AI assistant.",
    cta: "Get found on Google & AI",
  },
  {
    id: "social",
    label: "Better social media & ads",
    sub: "Scroll-stopping reels, consistent posting and targeted Google, Meta, LinkedIn and TikTok ads that turn attention into leads.",
    cta: "Grow my social & ads",
  },
  {
    id: "new",
    label: "A website, app or platform",
    sub: "Custom websites, iOS & Android apps, booking systems and portals built fast, designed for your customers and owned by you.",
    cta: "Plan my build",
  },
] as const;

export const HOME_QUIZ_QUESTIONS = [
  "Can visitors tell what you do in 3 seconds?",
  "Is there one clear button to call or get a quote?",
  "Does it load fast on a phone?",
  "Do real customer reviews appear near the top?",
  "Do you show up when people search in your city?",
] as const;

export const HOME_TEARDOWN_SPOTS = [
  {
    n: 1,
    top: "14%",
    left: "88%",
    title: "Where is the phone number?",
    problem: "Buried in the footer. Half of mobile visitors won't scroll to find it.",
    fix: "Put a tap-to-call button and clear CTA right in the top bar.",
  },
  {
    n: 2,
    top: "32%",
    left: "50%",
    title: '"Welcome to our website" says nothing',
    problem: "Visitors leave in 3 seconds if they can't tell what you do and where.",
    fix: "A specific headline: what you do, who for, and which city.",
  },
  {
    n: 3,
    top: "43%",
    left: "30%",
    title: "Auto-playing image slider",
    problem: "Sliders slow phones down and almost nobody clicks slide two.",
    fix: "One crisp hero message with one primary action.",
  },
  {
    n: 4,
    top: "64%",
    left: "20%",
    title: "No proof anyone trusts you",
    problem: "No Google rating, no real reviews, no local projects.",
    fix: "Put your star rating and 3 real local reviews right under the hero.",
  },
  {
    n: 5,
    top: "78%",
    left: "60%",
    title: "A wall of text on mobile",
    problem: "Tiny grey text nobody reads on a 6-inch phone screen.",
    fix: "Scannable short blocks, plain words and big tap targets.",
  },
  {
    n: 6,
    top: "92%",
    left: "50%",
    title: "Dead-end footer",
    problem: "People reach the bottom with no easy next step.",
    fix: "End every page with a simple, low-pressure way to get in touch.",
  },
] as const;

export const HOME_SERVICES_TABS = [
  {
    id: "dev",
    label: "Project development",
    title: "Websites, apps & custom software that convert",
    body: "Fast, mobile-first websites on Next.js or WordPress, iOS & Android mobile apps, and custom platforms with Strapi & PostgreSQL.",
    href: "/services/project-development",
    link: "Explore project development",
    points: [
      "Custom design around how your customers buy",
      "Fast on mobile phones and Core Web Vitals",
      "Tap-to-call, online booking & instant quote forms",
      "Full ownership of code, content and domain",
    ],
  },
  {
    id: "seo",
    label: "SEO, AEO & GEO",
    title: "Get found on Google, Google Maps & AI search",
    body: "Rank higher in organic search, show up in the Google Maps 3-pack, and get recommended by ChatGPT, Gemini & Google AI Overviews.",
    href: "/services/seo",
    link: "Explore SEO, AEO & GEO",
    points: [
      "Technical SEO & clean page architecture",
      "Google Business Profile & local neighbourhood pages",
      "Answer-first AEO & GEO content + schema markup",
      "Monthly reporting in plain English, no lock-in",
    ],
  },
  {
    id: "smo",
    label: "Social media (SMO)",
    title: "Consistent content & reels that build local trust",
    body: "Strategy, short-form video, post design and community management across Instagram, Facebook, LinkedIn, TikTok and YouTube Shorts.",
    href: "/services/social-media-marketing",
    link: "Explore social media",
    points: [
      "Monthly content calendar approved by you",
      "Scripted, filmed & edited Reels, TikToks and Shorts",
      "Scheduling, captions, comments & DM replies",
      "Monthly growth & engagement report",
    ],
  },
  {
    id: "ads",
    label: "Performance marketing",
    title: "Paid ads built around calls, leads & sales",
    body: "Google Search & Local Services Ads, Meta Ads, LinkedIn B2B campaigns, TikTok Ads and high-converting landing pages.",
    href: "/services/performance-marketing",
    link: "Explore performance marketing",
    points: [
      "Campaigns focused on leads and ROAS, not clicks",
      "Dedicated landing pages built to convert ad traffic",
      "Call tracking, form tracking & CRM attribution",
      "Weekly testing of creative, copy & audiences",
    ],
  },
] as const;

export const HOME_INDUSTRIES = [
  {
    id: "trades",
    label: "Trades & home services",
    short: "trades",
    href: "/industries/trades-home-services",
    searches: [
      "emergency plumber near me",
      "roof repair cost Vancouver",
      "best electrician in Surrey",
    ],
    ai: "Who's a reliable furnace repair company near me?",
    build: [
      "Tap-to-call website with instant quote form",
      "Local SEO + Google Business Profile for Maps pack",
      "Google Search & Local Services Ads for urgent jobs",
    ],
    win: "More booked calls and exclusive local leads without paying shared-lead sites.",
  },
  {
    id: "realestate",
    label: "Real estate",
    short: "real estate",
    href: "/industries/real-estate",
    searches: [
      "homes for sale in Burnaby",
      "Vancouver pre-construction condos",
      "top realtor in Kitsilano",
    ],
    ai: "Which realtor knows the Vancouver west side condo market best?",
    build: [
      "CREA DDF® / MLS® powered property search website",
      "Neighbourhood guide pages & local SEO",
      "Listing reels, YouTube tours & Meta lead ads",
    ],
    win: "More direct buyer & seller enquiries from organic search and listing reels.",
  },
  {
    id: "clinics",
    label: "Clinics & wellness",
    short: "clinics",
    href: "/industries/clinics-wellness",
    searches: [
      "dentist near me open Saturday",
      "physiotherapy clinic Vancouver",
      "direct billing chiropractor Burnaby",
    ],
    ai: "What's a well-reviewed physio clinic in Vancouver with direct billing?",
    build: [
      "Patient-friendly website with Jane/online booking",
      "Treatment pages + Google Maps & review growth",
      "Educational reels & local search ads for new patients",
    ],
    win: "Steady new patient bookings from Google Maps, search and local Meta ads.",
  },
  {
    id: "restaurants",
    label: "Restaurants & cafés",
    short: "restaurants",
    href: "/industries/restaurants-cafes",
    searches: [
      "best brunch near me",
      "Italian restaurant downtown Vancouver",
      "catering for corporate event",
    ],
    ai: "Where should I book a group dinner in Vancouver this Friday?",
    build: [
      "Mobile-first menu, table booking & direct ordering",
      "Google Maps optimization & review generation",
      "Mouth-watering reels, TikToks & local foot-traffic ads",
    ],
    win: "More direct table reservations and catering enquiries with zero third-party commission.",
  },
  {
    id: "fitness",
    label: "Gyms & fitness",
    short: "fitness",
    href: "/industries/gyms-fitness",
    searches: [
      "pilates studio near me",
      "24 hour gym Vancouver",
      "personal trainer Surrey",
    ],
    ai: "What's a friendly strength training gym near downtown Vancouver?",
    build: [
      "Website + member & class booking app experience",
      "Local SEO for classes, neighbourhoods & trial offers",
      "Transformation reels & Meta trial-pass campaigns",
    ],
    win: "Higher trial-pass signups and stronger member retention with connected apps.",
  },
  {
    id: "pro",
    label: "Professional services",
    short: "professional",
    href: "/industries/professional-services",
    searches: [
      "small business accountant Vancouver",
      "employment lawyer BC",
      "corporate tax advisor Canada",
    ],
    ai: "Who's a trusted CPA firm for Canadian tech startups?",
    build: [
      "Credible, fast website with clear practice pages",
      "Authority SEO, AEO & GEO content that AI cites",
      "LinkedIn thought-leadership & high-intent Google Ads",
    ],
    win: "Better-fit consultations from clients who already trust your expertise.",
  },
  {
    id: "ecom",
    label: "E-commerce & retail",
    short: "e-commerce",
    href: "/industries/ecommerce-retail",
    searches: [
      "Canadian skincare brands",
      "best ergonomic desk chair Canada",
      "buy organic coffee beans online",
    ],
    ai: "What are the best Canadian-made outdoor gear brands?",
    build: [
      "Fast Shopify or headless Next.js storefront",
      "Product & collection SEO + schema markup",
      "Google Shopping, Meta & TikTok ROAS campaigns",
    ],
    win: "Higher conversion rate, lower cart abandonment and profitable ad return.",
  },
  {
    id: "tech",
    label: "Startups & tech",
    short: "startups",
    href: "/industries/startups-tech",
    searches: [
      "MVP development agency Canada",
      "B2B SaaS SEO agency",
      "LinkedIn ads for software",
    ],
    ai: "What's the best software platform for [category] in Canada?",
    build: [
      "MVP web & mobile apps built on Next.js & PostgreSQL",
      "Category SEO, comparison pages & GEO citations",
      "LinkedIn demand gen & high-converting demo pages",
    ],
    win: "Faster launch from idea to paying users, plus repeatable B2B pipeline.",
  },
] as const;

export const HOME_FAQS = [
  {
    q: "How much does a website cost in Canada?",
    a: "Most small business websites cost $2,800–$8,500 CAD. Ours start at $2,800, with a fixed quote before work begins.",
  },
  {
    q: "How long until I see more leads?",
    a: "Conversion fixes can lift enquiries within weeks. SEO usually builds over 2–4 months.",
  },
  {
    q: "Can you get my business recommended by ChatGPT?",
    a: "No one can guarantee it. We strengthen what AI tools rely on: clear answer-first pages, structured data, your Google Business Profile, consistent listings and reviews.",
  },
  {
    q: "Do you work with businesses outside BC?",
    a: "Yes, across Canada, including Ontario and Alberta, over video calls.",
  },
  {
    q: "Do I own my website?",
    a: "Yes: the domain, content and code. [Adjust to your terms.]",
  },
] as const;
