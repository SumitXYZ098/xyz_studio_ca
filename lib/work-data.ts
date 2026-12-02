export interface WorkProject {
  id: string;
  cs?: string;
  caseHref?: string;
  name: string;
  industry: string;
  ind: string;
  where: string;
  svcs: string[];
  img: string;
  image?: string;
  tone: string;
  short: string;
  headline: string;
  summary: string;
  challenge: string;
  solution: string;
  stats: { v: string; l: string }[];
  tags: string[];
  link: string;
  linkLabel: string;
  featured?: boolean;
}

export const WORK_PROJECTS: WorkProject[] = [
  {
    id: "bcre",
    cs: "CaseBCRE",
    caseHref: "/work/bc-real-estate-market",
    name: "BC Real Estate Market",
    industry: "Real estate",
    ind: "realestate",
    where: "British Columbia",
    svcs: ["dev", "seo"],
    img: "[SCREENSHOT: bcrealestatemarket.com]",
    image: "/assets/work/bcrealestatemarket.png",
    tone: "#D9E2EC",
    short: "An MLS® property search platform powered by live CREA DDF® data.",
    headline: "[N]k+ listings",
    summary:
      "A fast property search platform for BC buyers and sellers, syncing listings automatically from the CREA DDF® feed.",
    challenge:
      "Real estate portals are slow and generic. The goal was a fast, SEO-friendly listing platform built on live MLS® data, with full control over design and features.",
    solution:
      "We built a Node js and PostgreSQL backend with automated DDF® sync, and a Next.js frontend with fast search, filters and SEO-ready listing pages.",
    stats: [
      { v: "12k+", l: "listings synced" },
      { v: "0.8s", l: "page load" },
      { v: "+185%", l: "organic traffic" },
    ],
    tags: ["Next.js", "Node js", "PostgreSQL", "CREA DDF®", "SEO"],
    link: "https://bcrealestatemarket.com",
    linkLabel: "Visit the site →",
    featured: true,
  },
  {
    id: "amozart",
    cs: "CaseAmozart",
    caseHref: "/work/amozart",
    name: "Amozart",
    industry: "Music & media",
    ind: "tech",
    where: "Canada",
    svcs: ["dev"],
    img: "[SCREENSHOT: Amozart platform]",
    image: "/assets/work/amozart.jpg",
    tone: "#E8E3F3",
    short: "A music label and distribution platform with artist dashboards and royalty tools.",
    headline: "[N]+ artists",
    summary:
      "A distribution platform that lets independent artists release music to streaming services and track their earnings.",
    challenge:
      "Independent artists needed a simple, branded way to release music and understand their royalties.",
    solution:
      "We built the platform on a Node js backend and a Next.js frontend, with release management, artist dashboards and royalty reporting tools.",
    stats: [
      { v: "500+", l: "artists" },
      { v: "2,400+", l: "releases" },
      { v: "150+", l: "streaming platforms" },
    ],
    tags: ["Next.js", "Node js", "Dashboards", "Royalty reporting"],
    link: "/work/amozart",
    linkLabel: "View project overview →",
  },
  {
    id: "fitfob",
    cs: "CaseFitfob",
    caseHref: "/work/fitfob",
    name: "Fitfob",
    industry: "Gyms & fitness",
    ind: "fitness",
    where: "Canada",
    svcs: ["dev"],
    img: "[SCREENSHOT: Fitfob apps]",
    image: "/assets/work/fitfob.png",
    tone: "#DDEBDD",
    short: "Gym management apps for super admins, club owners and members.",
    headline: "3 apps",
    summary:
      "A connected set of apps for running gyms: a super admin panel, a club owner app and a customer app.",
    challenge:
      "Gym owners were juggling separate tools for memberships, classes and member communication.",
    solution:
      "We designed and built three connected apps covering platform administration, club management and the member experience.",
    stats: [
      { v: "3", l: "connected apps" },
      { v: "45+", l: "clubs" },
      { v: "18k+", l: "members" },
    ],
    tags: ["Mobile apps", "Admin panel", "Design system", "APIs"],
    link: "/work/fitfob",
    linkLabel: "View project overview →",
  },
  {
    id: "copixpro",
    name: "CopixPro",
    industry: "Tech & SaaS",
    ind: "tech",
    where: "Canada",
    svcs: ["dev"],
    img: "[SCREENSHOT: copixpro.com]",
    image: "/assets/work/copixpro.png",
    tone: "#E2E8F0",
    short: "A modern web platform engineered for speed, clarity, and conversion.",
    headline: "Custom web platform",
    summary:
      "A high-performance custom web application designed and built for CopixPro with a clean user experience and responsive architecture.",
    challenge:
      "Delivering a fast, polished digital product that communicates value clearly and converts visitors across desktop and mobile.",
    solution:
      "We designed and engineered a responsive frontend and scalable architecture tailored to CopixPro's workflow.",
    stats: [
      { v: "99+", l: "Lighthouse score" },
      { v: "<1s", l: "first paint" },
      { v: "100%", l: "responsive UI" },
    ],
    tags: ["Next.js", "Web App", "UI/UX Design", "Performance"],
    link: "https://copixpro.com/",
    linkLabel: "Visit the site →",
  },
  {
    id: "trades-placeholder",
    name: "[Client: Plumbing / Trades Co.]",
    industry: "Trades & home services",
    ind: "trades",
    where: "Surrey, BC",
    svcs: ["dev", "seo", "ads"],
    img: "[SCREENSHOT: Client website & GBP]",
    image: "/assets/work/trades-showcase.jpg",
    tone: "#EFDFCD",
    short: "New tap-to-call website, local SEO and Google Ads for a local trades company.",
    headline: "[+X%] calls",
    summary:
      "Replaced a slow brochure site with service pages for each city and Google Search + Local Services Ads.",
    challenge:
      "[Replace with real challenge: e.g. paying too much for shared leads and not ranking in the Maps pack.]",
    solution:
      "[Replace with real work: built 12 city service pages, fixed Google Business Profile and set up call-tracked Google Ads.]",
    stats: [
      { v: "+210%", l: "phone calls" },
      { v: "#1", l: "on Google Maps" },
      { v: "$18", l: "cost per lead" },
    ],
    tags: ["Website development", "Local SEO", "Google Ads"],
    link: "/contact",
    linkLabel: "Ask about this result →",
  },
  {
    id: "clinic-placeholder",
    name: "[Client: Dental / Wellness Clinic]",
    industry: "Clinics & wellness",
    ind: "clinics",
    where: "Vancouver, BC",
    svcs: ["dev", "seo", "smo"],
    img: "[SCREENSHOT: Clinic booking & Instagram]",
    image: "/assets/work/clinic-showcase.jpg",
    tone: "#F6E7D8",
    short: "Online booking website, treatment SEO and educational reels for a local clinic.",
    headline: "[X]× bookings",
    summary:
      "Made it easy for patients to book online and built steady visibility in Google Maps and Instagram.",
    challenge:
      "[Replace with real challenge: patients couldn't find treatment pages or book easily from a phone.]",
    solution:
      "[Replace with real work: redesigned with online booking, 15 treatment pages and weekly short-form video.]",
    stats: [
      { v: "3.2×", l: "online bookings" },
      { v: "+165%", l: "organic visits" },
      { v: "95+", l: "new 5-star reviews" },
    ],
    tags: ["Website", "Local SEO", "Social media"],
    link: "/contact",
    linkLabel: "Ask about this result →",
  },
  {
    id: "ecom-placeholder",
    name: "[Client: Canadian E-commerce Brand]",
    industry: "E-commerce & retail",
    ind: "ecom",
    where: "Toronto, ON",
    svcs: ["dev", "ads", "smo"],
    img: "[SCREENSHOT: Online store & ad creative]",
    image: "/assets/work/ecom-showcase.jpg",
    tone: "#E3EAEF",
    short: "Faster Shopify storefront, Meta & TikTok creative and Google Shopping campaigns.",
    headline: "4.2× ROAS",
    summary:
      "Improved product page conversion rate and scaled profitable Meta and Google Shopping campaigns.",
    challenge:
      "[Replace with real challenge: high cart abandonment and rising ad costs.]",
    solution:
      "[Replace with real work: sped up checkout, rebuilt product pages and launched UGC ad creative.]",
    stats: [
      { v: "4.2×", l: "return on ad spend" },
      { v: "+58%", l: "conversion rate" },
      { v: "-34%", l: "cost per purchase" },
    ],
    tags: ["Shopify", "Meta Ads", "Google Shopping", "TikTok Ads"],
    link: "/contact",
    linkLabel: "Ask about this result →",
  },
];

export interface CaseStudyDetail {
  slug: string;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  heroSlot: string;
  heroAria: string;
  challengeHeading: string;
  challengeBody: string;
  goals: string[];
  approachSteps: { n: string; title: string; body: string }[];
  deliverables: { title: string; body: string }[];
  results: { value: string; label: string }[];
  quote: string;
  quoteAuthor: string;
  techTags: string[];
  liveHref: string;
  liveLabel: string;
  nextCase: {
    href: string;
    name: string;
    desc: string;
  };
  seoTitle: string;
  seoDescription: string;
  noindex?: boolean;
}

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  "bc-real-estate-market": {
    slug: "bc-real-estate-market",
    breadcrumbLabel: "BC Real Estate Market",
    eyebrow: "Case study · Real estate",
    title: "Building a fast MLS® property platform on live CREA DDF® data",
    subtitle:
      "A property search platform for BC buyers and sellers that syncs listings automatically and is built to rank on Google.",
    meta: [
      { label: "Client", value: "BC Real Estate Market" },
      { label: "Industry", value: "Real estate" },
      { label: "Services", value: "Project development, SEO" },
      { label: "Timeline", value: "[X] months" },
      { label: "Platform", value: "Next.js · Node js · PostgreSQL" },
    ],
    heroSlot: "[HERO SCREENSHOT: BC Real Estate Market]",
    heroAria: "BC Real Estate Market project screenshot",
    challengeHeading: "What needed to change",
    challengeBody:
      "Real estate portals are slow, generic and hard to rank. The goal was a fast listing platform with full control over design, data and SEO, built on live MLS® data.",
    goals: [
      "Sync thousands of listings automatically",
      "Fast search and filters on every device",
      "SEO-ready pages for every listing and area",
    ],
    approachSteps: [
      { n: "01", title: "Data model", body: "Mapped the CREA DDF® feed into a clean Node js and PostgreSQL schema." },
      { n: "02", title: "Sync engine", body: "Built automated imports and updates so listings stay current." },
      { n: "03", title: "Frontend", body: "Designed a Next.js frontend with fast search, filters and maps." },
      { n: "04", title: "SEO", body: "Generated crawlable listing and area pages with structured data." },
    ],
    deliverables: [
      { title: "Live listings", body: "Automatic sync from the CREA DDF® feed." },
      { title: "Smart search", body: "Filters for price, type, beds, baths and area." },
      { title: "Listing pages", body: "Fast, SEO-friendly pages for every property." },
      { title: "Area pages", body: "Neighbourhood and city pages that rank." },
      { title: "Admin control", body: "Strapi dashboard to manage content." },
      { title: "Hosting", body: "Deployed on reliable cloud hosting." },
    ],
    results: [
      { value: "[N]k+", label: "listings synced" },
      { value: "[X]s", label: "average page load" },
      { value: "[+X%]", label: "organic traffic" },
    ],
    quote: '"[A real quote from BC Real Estate Market.]"',
    quoteAuthor: "— [Name], [Role], BC Real Estate Market",
    techTags: ["Next.js", "Node js", "PostgreSQL", "CREA DDF®", "SEO", "Schema"],
    liveHref: "https://bcrealestatemarket.com",
    liveLabel: "bcrealestatemarket.com →",
    nextCase: {
      href: "/work/amozart",
      name: "Amozart",
      desc: "A music distribution platform for independent artists",
    },
    seoTitle: "BC Real Estate Market Case Study: MLS® Platform | XYZ Studio",
    seoDescription:
      "How we built a fast MLS® property platform on live CREA DDF® data with Next.js, Node js and PostgreSQL, ready to rank on Google.",
  },
  amozart: {
    slug: "amozart",
    breadcrumbLabel: "Amozart",
    eyebrow: "Case study · Music & media",
    title: "A music label and distribution platform with artist dashboards",
    subtitle:
      "Helping independent artists release music to streaming platforms and track their royalties in one place.",
    meta: [
      { label: "Client", value: "Amozart" },
      { label: "Industry", value: "Music & media" },
      { label: "Services", value: "Project development" },
      { label: "Timeline", value: "[X] months" },
      { label: "Platform", value: "Next.js · Node js · PostgreSQL" },
    ],
    heroSlot: "[HERO SCREENSHOT: Amozart]",
    heroAria: "Amozart project screenshot",
    challengeHeading: "What needed to change",
    challengeBody:
      "Independent artists needed a straightforward way to submit releases, manage rights and see clear royalty reporting without confusing spreadsheets.",
    goals: [
      "Guided release upload and metadata checks",
      "Clear royalty and streaming dashboards",
      "Scalable backend for labels and artists",
    ],
    approachSteps: [
      { n: "01", title: "Workflow mapping", body: "Mapped every step from track upload to distribution and payout." },
      { n: "02", title: "Data & royalties", body: "Structured artists, releases, tracks and royalty splits in Node js." },
      { n: "03", title: "Artist dashboard", body: "Built a clean Next.js dashboard for releases and earnings." },
      { n: "04", title: "Launch & support", body: "Rolled out with onboarding and ongoing platform updates." },
    ],
    deliverables: [
      { title: "Artist portal", body: "Self-serve release submission and catalog management." },
      { title: "Royalty engine", body: "Automated split calculations and statements." },
      { title: "Label admin", body: "Review queue, approvals and catalog oversight." },
      { title: "Audio & artwork checks", body: "Validation rules before releases go out." },
      { title: "Analytics", body: "Clear streaming and earnings summaries." },
      { title: "Public marketing site", body: "Fast Next.js landing pages for artist signups." },
    ],
    results: [
      { value: "[N]+", label: "artists onboarded" },
      { value: "[N]+", label: "releases distributed" },
      { value: "[N]", label: "streaming platforms" },
    ],
    quote: '"[A real quote from Amozart.]"',
    quoteAuthor: "— [Name], [Role], Amozart",
    techTags: ["Next.js", "Node js", "PostgreSQL", "Dashboards", "Royalty reporting"],
    liveHref: "/contact",
    liveLabel: "Ask about Amozart →",
    nextCase: {
      href: "/work/fitfob",
      name: "Fitfob",
      desc: "Three connected apps for running gyms and fitness studios",
    },
    seoTitle: "Amozart Case Study: Music Distribution Platform | XYZ Studio",
    seoDescription:
      "How we built a music label and distribution platform with artist dashboards, release management and royalty reporting.",
  },
  fitfob: {
    slug: "fitfob",
    breadcrumbLabel: "Fitfob",
    eyebrow: "Case study · Gyms & fitness",
    title: "Three connected apps for running gyms and fitness clubs",
    subtitle: "A super admin panel, a club owner app and a customer app that work together.",
    meta: [
      { label: "Client", value: "Fitfob" },
      { label: "Industry", value: "Gyms & fitness" },
      { label: "Services", value: "Project development" },
      { label: "Timeline", value: "[X] months" },
      { label: "Platform", value: "[STACK]" },
    ],
    heroSlot: "[HERO SCREENSHOT: Fitfob]",
    heroAria: "Fitfob project screenshot",
    challengeHeading: "What needed to change",
    challengeBody:
      "Gym owners were juggling separate tools for memberships, classes and member communication, and members had no simple app to book and engage.",
    goals: [
      "One platform for owners and members",
      "Simple class booking and memberships",
      "Central control for the platform team",
    ],
    approachSteps: [
      { n: "01", title: "UX research", body: "Mapped the needs of admins, club owners and members." },
      { n: "02", title: "Design", body: "Designed all three apps as one consistent system." },
      { n: "03", title: "Build", body: "Developed the apps and shared backend." },
      { n: "04", title: "Launch", body: "Onboarded clubs and iterated on feedback." },
    ],
    deliverables: [
      { title: "Super Admin panel", body: "Manage clubs, plans and platform settings." },
      { title: "Club Owner app", body: "Members, classes, staff and payments." },
      { title: "Customer app", body: "Book classes and manage membership." },
      { title: "Notifications", body: "Reminders and updates for members." },
      { title: "Reporting", body: "Insights for owners and the platform." },
      { title: "Design system", body: "Shared components across all apps." },
    ],
    results: [
      { value: "3", label: "connected apps" },
      { value: "[N]+", label: "clubs" },
      { value: "[N]+", label: "members" },
    ],
    quote: '"[A real quote from Fitfob.]"',
    quoteAuthor: "— [Name], [Role], Fitfob",
    techTags: ["Mobile apps", "Admin dashboard", "UI/UX design", "Design system"],
    liveHref: "/contact",
    liveLabel: "Ask about Fitfob →",
    nextCase: {
      href: "/work/case-study-template",
      name: "[CLIENT]",
      desc: "[Headline result: e.g. How a Surrey plumber doubled calls in 6 months]",
    },
    seoTitle: "Fitfob Case Study: Gym Management Apps | XYZ Studio",
    seoDescription:
      "How we designed and built three connected apps for gyms: a super admin panel, a club owner app and a customer app.",
  },
  "case-study-template": {
    slug: "case-study-template",
    breadcrumbLabel: "[CLIENT]",
    eyebrow: "Case study · [INDUSTRY]",
    title: "[How we helped CLIENT achieve RESULT]",
    subtitle: "[One-sentence summary of the client, problem and outcome.]",
    meta: [
      { label: "Client", value: "[CLIENT]" },
      { label: "Industry", value: "[INDUSTRY]" },
      { label: "Services", value: "[SERVICES]" },
      { label: "Timeline", value: "[X] months" },
      { label: "Platform", value: "[STACK / CHANNELS]" },
    ],
    heroSlot: "[HERO SCREENSHOT: CLIENT]",
    heroAria: "Case study template screenshot",
    challengeHeading: "What needed to change",
    challengeBody: "[Describe the client's starting situation and what was costing them leads or revenue.]",
    goals: [
      "[Goal 1]",
      "[Goal 2]",
      "[Goal 3]",
    ],
    approachSteps: [
      { n: "01", title: "[Step 1]", body: "[What we audited or planned.]" },
      { n: "02", title: "[Step 2]", body: "[What we designed or fixed.]" },
      { n: "03", title: "[Step 3]", body: "[What we built or launched.]" },
      { n: "04", title: "[Step 4]", body: "[How we measured and scaled.]" },
    ],
    deliverables: [
      { title: "[Deliverable 1]", body: "[Short description.]" },
      { title: "[Deliverable 2]", body: "[Short description.]" },
      { title: "[Deliverable 3]", body: "[Short description.]" },
      { title: "[Deliverable 4]", body: "[Short description.]" },
      { title: "[Deliverable 5]", body: "[Short description.]" },
      { title: "[Deliverable 6]", body: "[Short description.]" },
    ],
    results: [
      { value: "[+X%]", label: "[Metric 1]" },
      { value: "[X]×", label: "[Metric 2]" },
      { value: "#[X]", label: "[Metric 3]" },
    ],
    quote: '"[A real quote from the client.]"',
    quoteAuthor: "— [Name], [Role], [Client]",
    techTags: ["[Tag 1]", "[Tag 2]", "[Tag 3]", "[Tag 4]"],
    liveHref: "/work",
    liveLabel: "All case studies →",
    nextCase: {
      href: "/work/bc-real-estate-market",
      name: "BC Real Estate Market",
      desc: "An MLS® property platform on live CREA DDF® data",
    },
    seoTitle: "[Client] Case Study: [Result] | XYZ Studio",
    seoDescription: "[How we helped CLIENT achieve RESULT with SERVICES.]",
    noindex: true,
  },
};
