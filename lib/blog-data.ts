export type BlogTopicKey = "dev" | "seo" | "ai" | "smo" | "ads" | "case";

export interface BlogPostSummary {
  topic: BlogTopicKey;
  title: string;
  excerpt: string;
  mins: number;
  slug: string;
  tag?: string;
}

export const BLOG_TOPIC_IMAGES: Record<
  BlogTopicKey,
  { src: string; alt: string }
> = {
  dev: {
    src: "/assets/blog/web-development.jpg",
    alt: "Isometric web browser and mobile app interface wireframes illustration",
  },
  seo: {
    src: "/assets/blog/local-seo.jpg",
    alt: "Local map pin, five-star review card, and search ranking growth chart",
  },
  ai: {
    src: "/assets/blog/ai-search-geo.jpg",
    alt: "AI search citation nodes connecting recommendation cards",
  },
  smo: {
    src: "/assets/blog/social-media.jpg",
    alt: "Short-form vertical video reels, camera aperture, and engagement cards",
  },
  ads: {
    src: "/assets/blog/paid-ads.jpg",
    alt: "Paid advertising analytics cards, target rings, and upward conversion arrow",
  },
  case: {
    src: "/assets/blog/case-study.jpg",
    alt: "Laptop and smartphone displaying client growth dashboards on a studio desk",
  },
};

export const BLOG_TOPICS = [
  ["all", "All"],
  ["seo", "SEO"],
  ["ai", "AEO & GEO"],
  ["smo", "Social media"],
  ["ads", "Ads"],
  ["dev", "Development"],
  ["case", "Case studies"],
] as const;

export const BLOG_POSTS: BlogPostSummary[] = [
  {
    topic: "dev",
    title: "How much does a website cost in Canada? (2026 pricing guide)",
    excerpt:
      "Real price ranges for small business websites in CAD, and what drives the cost up or down.",
    mins: 8,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "seo",
    title: "Google Business Profile: 12 fixes that win more calls",
    excerpt:
      "The settings, photos and posts that move you up the Maps pack, in order of impact.",
    mins: 10,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "ai",
    title: "What is GEO? Generative engine optimization explained",
    excerpt:
      "How AI search differs from Google search, and what it means for your website.",
    mins: 7,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "smo",
    title: "How often should a small business post on social media?",
    excerpt:
      "Realistic posting schedules for Instagram, Facebook, LinkedIn and TikTok.",
    mins: 6,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "ads",
    title: "Google Ads vs Meta Ads: where should your budget go?",
    excerpt:
      "Intent vs discovery, costs and which businesses win on each platform.",
    mins: 9,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "seo",
    title: "Local SEO checklist for BC small businesses",
    excerpt:
      "A printable checklist for getting found in Vancouver, Surrey, Kelowna and beyond.",
    mins: 12,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "smo",
    title: "Reels that get customers: 15 ideas for local businesses",
    excerpt: "Short video ideas you can film this week with just a phone.",
    mins: 8,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "dev",
    title: "How much does it cost to build an app in Canada?",
    excerpt: "MVP vs full app, native vs cross-platform, and realistic budgets in CAD.",
    mins: 10,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "ads",
    title: "LinkedIn Ads for B2B: a beginner's guide",
    excerpt: "Targeting, budgets and lead gen forms that actually work.",
    mins: 9,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "ai",
    title: "How to get your business recommended by ChatGPT",
    excerpt:
      "What AI tools look at when they recommend a business, and the 7 changes that matter most.",
    mins: 9,
    slug: "/blog/get-recommended-by-chatgpt",
  },
  {
    topic: "case",
    title: "Case study: how [CLIENT] grew enquiries by [X%]",
    excerpt: "[One line on the challenge, what we did and the result.]",
    mins: 5,
    slug: "/work/bc-real-estate-market",
  },
  {
    topic: "ads",
    title: "TikTok Ads for small businesses: is it worth it?",
    excerpt: "Who TikTok works for, what it costs and how to test it safely.",
    mins: 7,
    slug: "/blog/get-recommended-by-chatgpt",
  },
];

export const HOME_BLOG_TABS = [
  { id: "all", label: "All guides" },
  { id: "seo", label: "SEO & Google" },
  { id: "ai", label: "AI search" },
  { id: "smo", label: "Social media" },
  { id: "ads", label: "Paid ads" },
  { id: "dev", label: "Web & apps" },
] as const;

export const HOME_BLOG_CARDS = [
  {
    cat: "ai",
    tag: "AEO & GEO",
    title: "How to get your business recommended by ChatGPT",
    excerpt:
      "What AI tools look at when they recommend a local business, and the 7 changes that matter most.",
    mins: 9,
    href: "/blog/get-recommended-by-chatgpt",
  },
  {
    cat: "seo",
    tag: "Local SEO",
    title: "Google Business Profile: 12 fixes that win more calls",
    excerpt:
      "The settings, photos and posts that move you up the Maps pack, in order of impact.",
    mins: 10,
    href: "/blog/get-recommended-by-chatgpt",
  },
  {
    cat: "dev",
    tag: "Web development",
    title: "How much does a website cost in Canada? (2026 guide)",
    excerpt:
      "Real price ranges for small business websites in CAD, and what drives the cost up or down.",
    mins: 8,
    href: "/blog/get-recommended-by-chatgpt",
  },
  {
    cat: "smo",
    tag: "Social media",
    title: "Reels that get customers: 15 ideas for local businesses",
    excerpt: "Short video ideas you can film this week with just a phone.",
    mins: 8,
    href: "/blog/get-recommended-by-chatgpt",
  },
  {
    cat: "ads",
    tag: "Paid ads",
    title: "Google Ads vs Meta Ads: where should your budget go?",
    excerpt:
      "Intent vs discovery, costs and which businesses win on each platform.",
    mins: 9,
    href: "/blog/get-recommended-by-chatgpt",
  },
] as const;

export const CHATGPT_GUIDE_TOC = [
  { id: "takeaways", label: "Key takeaways" },
  { id: "how", label: "How AI tools recommend businesses" },
  { id: "terms", label: "SEO vs AEO vs GEO" },
  { id: "check", label: "Check what AI says about you" },
  { id: "changes", label: "7 changes that matter most" },
  { id: "time", label: "How long it takes" },
  { id: "mistakes", label: "Common mistakes" },
  { id: "faq", label: "FAQ" },
] as const;

export const CHATGPT_GUIDE_STEPS = [
  {
    n: 1,
    title: "Get your Google Business Profile in order",
    body: "Use your real business name, exact categories, full list of services, areas served, current hours and real photos.",
  },
  {
    n: 2,
    title: "Build steady, specific Google reviews",
    body: "AI tools pay close attention to recent reviews that mention the service and city (for example, 'furnace repair in Burnaby').",
  },
  {
    n: 3,
    title: "Make your business details identical everywhere",
    body: "Same name, address, phone number and website on Google, Apple Maps, Yelp, BBB, industry directories and social profiles.",
  },
  {
    n: 4,
    title: "Write answer-first service pages",
    body: "Start each service page with a clear 2-sentence explanation of what you do, who it's for, where you work and starting pricing.",
  },
  {
    n: 5,
    title: "Add structured data (Schema.org)",
    body: "LocalBusiness, Service and FAQPage JSON-LD helps search engines and AI systems read your facts cleanly.",
  },
  {
    n: 6,
    title: "Publish clear pricing & FAQ sections",
    body: "Customers ask AI about costs, timelines and service areas. If your site answers them clearly, you're much easier to cite.",
  },
  {
    n: 7,
    title: "Earn real local mentions",
    body: "Chamber of commerce listings, local sponsorships, podcasts, trade associations and partner links confirm you're a real, trusted business.",
  },
] as const;

export const CHATGPT_GUIDE_FAQS = [
  {
    q: "Can I pay to be recommended by ChatGPT?",
    a: "[Check current status before publishing: AI platforms are introducing ad formats, but organic recommendations can't be bought.]",
  },
  {
    q: "Do I still need regular SEO?",
    a: "Yes. AI tools often draw on pages that already rank well in search, so strong SEO supports AI visibility.",
  },
  {
    q: "Does this replace Google Business Profile?",
    a: "No — your Google Business Profile is actually one of the strongest inputs that AI recommendation tools rely on for local businesses.",
  },
  {
    q: "How often should we check what AI says about us?",
    a: "Once a month using 5–10 realistic customer prompts across ChatGPT, Gemini and Google AI Overviews.",
  },
] as const;
