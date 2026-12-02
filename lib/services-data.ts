export interface ServiceHeroStat {
  value: string;
  label: string;
}

export interface ServiceIncludedItem {
  title: string;
  body: string;
  get: string;
}

export interface ServiceTypeCard {
  n: string;
  title: string;
  body: string;
  href?: string;
  cta?: string;
}

import { TARGET_CITIES, type ProvinceCode } from "@/lib/geo";

export interface ServiceData {
  slug: string;
  city: string;
  prov: string;
  seo: {
    title: string;
    description: string;
    path: string;
    ogImage?: string;
  };
  breadcrumbs: { href: string; label: string }[];
  bcCurrent: string;
  eyebrow: string;
  h1: string;
  heroIntro: string;
  heroStats: ServiceHeroStat[];
  formKicker: string;
  formTitle: string;
  opts: string[];
  incl: ServiceIncludedItem[];
  quiz: string[];
  serviceShortName: string;
  ovTitle: string;
  ovParas: string[];
  tableTitle: string;
  tableRows: { label: string; value: string }[];
  painTitle: string;
  painCards: { title: string; body: string }[];
  locEyebrow: string;
  locTitle: string;
  locParas: string[];
  areaPrefix: string;
  typesEyebrow: string;
  typesTitle: string;
  typesCards: ServiceTypeCard[];
  incTitle: string;
  procTitle: string;
  procSteps: { n: string; title: string; body: string }[];
  chkTitle: string;
  chkCta: string;
  whyTitle: string;
  whySub: string;
  whyCards: { title: string; body: string }[];
  csMetric: string;
  csTitle: string;
  csQuote: string;
  priceLabel: string;
  priceAmount: string;
  priceUnit: string;
  priceFactors: string[];
  related: { href: string; tag: string; title: string; cta: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  authorText: string;
  ctaTitle: string;
  ctaBody: string;
}

export const VANCOUVER_NEIGHBOURHOODS = [
  {
    "slug": "downtown-vancouver",
    "name": "Downtown Vancouver"
  },
  {
    "slug": "kitsilano",
    "name": "Kitsilano"
  },
  {
    "slug": "burnaby",
    "name": "Burnaby"
  },
  {
    "slug": "surrey",
    "name": "Surrey"
  },
  {
    "slug": "richmond",
    "name": "Richmond"
  },
  {
    "slug": "north-vancouver",
    "name": "North Vancouver"
  },
  {
    "slug": "coquitlam",
    "name": "Coquitlam"
  },
  {
    "slug": "new-westminster",
    "name": "New Westminster"
  }
] as const;

export const SERVICES_DATA: Record<string, ServiceData> = {
  "project-development": {
    "slug": "project-development",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Website, App & Software Development {{ v.city }} | XYZ Studio",
      "description": "We design and build websites, iOS and Android apps and custom software for Canadian businesses, from scoping to launch and support. Get a fixed quote.",
      "path": "/services/project-development",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceDevelopment.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      }
    ],
    "bcCurrent": "Project development",
    "eyebrow": "Project development",
    "h1": "Website, app and software development in {{ v.city }}",
    "heroIntro": "XYZ Studio's project development team designs and builds websites, mobile apps and custom software for Canadian businesses. From a 10-page business website to a full platform with user accounts and payments, we handle strategy, design, development, launch and support. Projects start at $4,500 with a fixed quote. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$4,500",
        "label": "Starting price"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free project development plan",
    "formTitle": "What do you want to build?",
    "opts": [
      "A website",
      "A mobile app",
      "Custom software",
      "Not sure yet"
    ],
    "incl": [
      {
        "title": "Discovery & scoping",
        "body": "Workshops to understand your users, goals and must-haves before any design or code.",
        "get": "A written scope, timeline and fixed quote."
      },
      {
        "title": "UX & UI design",
        "body": "Wireframes and polished designs you click through and approve before we build.",
        "get": "Designs your customers and team will enjoy using."
      },
      {
        "title": "Development",
        "body": "Built on proven stacks: Next.js, WordPress, React Native, Flutter, Strapi and PostgreSQL.",
        "get": "Fast, secure, maintainable code."
      },
      {
        "title": "Integrations",
        "body": "Payments, CRMs, booking, email, maps and data feeds like CREA DDF®.",
        "get": "One connected system instead of five."
      },
      {
        "title": "Testing & launch",
        "body": "Device and browser testing, app store submission, redirects and analytics.",
        "get": "A smooth launch with nothing left to chance."
      },
      {
        "title": "Support & growth",
        "body": "Hosting, updates, monitoring and new features after launch.",
        "get": "A long-term partner, not a one-off build."
      }
    ],
    "quiz": [
      "Is your website or software more than 3 years old?",
      "Do you rely on spreadsheets for key parts of your business?",
      "Do customers ask for an app, portal or online booking?"
    ],
    "serviceShortName": "project development",
    "ovTitle": "What is project development?",
    "ovParas": [
      "Project development is the end-to-end process of turning a business idea into working digital product: a website, a mobile app or custom software. It covers scoping, design, development, testing, launch and ongoing support, handled by one team so nothing falls between the cracks.",
      "We build for {{ v.city }} startups, service businesses, clinics, real estate teams, retailers and growing companies that need technology to do more than a template can."
    ],
    "tableTitle": "Project development at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Project development"
      },
      {
        "label": "Includes",
        "value": "Websites, mobile apps, custom software"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$4,500 CAD"
      },
      {
        "label": "Stack",
        "value": "Next.js, WordPress, React Native, Strapi"
      },
      {
        "label": "Ownership",
        "value": "You own the code"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for project development",
    "painCards": [
      {
        "title": "Your website is holding you back",
        "body": "It's slow, dated or impossible to update, and it isn't bringing in work."
      },
      {
        "title": "You have an app idea but no team",
        "body": "You know what you want to build, but not who can design, build and launch it."
      },
      {
        "title": "Your tools don't fit your business",
        "body": "Spreadsheets and off-the-shelf software force your team into workarounds."
      }
    ],
    "locEyebrow": "Project development in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why project development matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} businesses compete for customers who expect fast websites, smooth apps and easy online booking. When your digital tools are slow, clunky or missing, customers notice, and they choose someone else.",
      "Our team has built websites, mobile apps and platforms for businesses in {{ v.city }} and across Canada, including MLS® real estate, music distribution and gym management platforms. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a {{ v.city }} client project or the industries you build for there.]"
    ],
    "areaPrefix": "project-development",
    "typesEyebrow": "Our project development services",
    "typesTitle": "Project development services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Website development in {{ v.city }}",
        "body": "Fast, mobile-first business websites on Next.js or WordPress, built to rank and convert.",
        "href": "/services/website-development",
        "cta": "Explore website development →"
      },
      {
        "n": "02",
        "title": "Mobile app development in {{ v.city }}",
        "body": "iOS and Android apps built cross-platform, from MVP to app store launch.",
        "href": "/services/mobile-app-development",
        "cta": "Explore mobile app development →"
      },
      {
        "n": "03",
        "title": "Custom software & web apps in {{ v.city }}",
        "body": "Portals, dashboards, booking systems and platforms built around your workflow.",
        "href": "/services/custom-software",
        "cta": "Explore custom software & web apps →"
      },
      {
        "n": "04",
        "title": "E-commerce development in {{ v.city }}",
        "body": "Shopify and custom online stores with fast checkout and product SEO."
      },
      {
        "n": "05",
        "title": "Maintenance & support in {{ v.city }}",
        "body": "Hosting, updates, backups, security and new features after launch."
      }
    ],
    "incTitle": "Everything in our project development service",
    "procTitle": "Our project development process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Discover",
        "body": "Map your goals, users and requirements."
      },
      {
        "n": "02",
        "title": "Design",
        "body": "Prototype and refine before development."
      },
      {
        "n": "03",
        "title": "Build",
        "body": "Develop in sprints with regular demos."
      },
      {
        "n": "04",
        "title": "Launch & support",
        "body": "Go live, train your team and keep improving."
      }
    ],
    "chkTitle": "Is it time to invest in project development?",
    "chkCta": "Get a free project development audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for project development",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "One team, start to finish",
        "body": "Strategy, design, development and launch under one roof, with one point of contact."
      },
      {
        "title": "Proven platforms",
        "body": "We've shipped real production platforms with thousands of records and users."
      },
      {
        "title": "Built to be found",
        "body": "Every website and app we launch is set up for SEO, analytics and marketing from day one."
      }
    ],
    "csMetric": "+185%",
    "csTitle": "More qualified platform leads for BC Real Estate Market",
    "csQuote": "Moving from slow templates to a custom platform cut page load times under a second and doubled inbound buyer leads.",
    "priceLabel": "Project development starts at",
    "priceAmount": "$4,500",
    "priceUnit": "starting",
    "priceFactors": [
      "Type of project: website, app or software",
      "Number of screens, pages and features",
      "Integrations and data sources",
      "Design depth and content needs"
    ],
    "related": [
      {
        "href": "/services/seo",
        "tag": "Search engine optimization",
        "title": "SEO services that bring Canadian businesses more customers",
        "cta": "Explore seo →"
      },
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/social-media-marketing",
        "tag": "Social media optimization & marketing (SMO)",
        "title": "Social media marketing that builds your brand and brings in customers",
        "cta": "Explore social media marketing →"
      }
    ],
    "faqTitle": "Project development in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you work with {{ v.city }} startups?",
        "a": "Yes. We help {{ v.city }} founders scope, design and launch a first version, then grow it."
      },
      {
        "q": "How much does an app or website cost in {{ v.city }}?",
        "a": "It depends on scope. Websites start at $4,500 and apps at $4,500, with a fixed quote after discovery."
      },
      {
        "q": "Can we meet in person in {{ v.city }}?",
        "a": "[Adjust: yes, for kickoffs and workshops, with ongoing work over video.]"
      },
      {
        "q": "What does project development include?",
        "a": "Everything needed to plan, design, build and launch a website, mobile app or custom software, plus support afterwards."
      },
      {
        "q": "Do you build both iOS and Android apps?",
        "a": "Yes. We usually build cross-platform with React Native or Flutter, so one codebase runs on both."
      },
      {
        "q": "Who owns the code?",
        "a": "You do: source code, accounts and content are yours."
      },
      {
        "q": "Can you take over an existing project?",
        "a": "Often, yes. We start with a code review and tell you honestly whether to improve it or rebuild."
      },
      {
        "q": "How do you price projects?",
        "a": "After discovery we give a fixed quote for the agreed scope, so there are no surprise invoices."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free project development audit, or book a 15-minute call with our team. No hard sell."
  },
  "website-development": {
    "slug": "website-development",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Website Design & Development in {{ v.city }} | XYZ Studio",
      "description": "Fast, mobile-first websites on Next.js or WordPress, built to rank on Google and turn visitors into enquiries. Projects from $2,800 with a fixed quote.",
      "path": "/services/website-development",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceWebDesign.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/project-development",
        "label": "Project development"
      }
    ],
    "bcCurrent": "Website development",
    "eyebrow": "Website design & development",
    "h1": "Website design in {{ v.city }} that turns visitors into customers",
    "heroIntro": "XYZ Studio designs and builds fast, mobile-first websites for Canadian small and mid-sized businesses. Every site is custom-designed, built on Next.js or WordPress, and set up to rank on Google and bring in enquiries. Projects start at $2,800 and most launch in 3–6 weeks. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$2,800",
        "label": "Starting one-time"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free website development plan",
    "formTitle": "How many pages will your site need?",
    "opts": [
      "1–5 pages",
      "6–15 pages",
      "16–40 pages",
      "Not sure yet"
    ],
    "incl": [
      {
        "title": "Custom design",
        "body": "No templates. We design around your customers, your brand and what makes people pick up the phone.",
        "get": "Homepage, service and contact page designs you approve before we build."
      },
      {
        "title": "Fast, mobile-first build",
        "body": "Built on Next.js or WordPress, tuned for speed and Core Web Vitals on every device.",
        "get": "A site that loads in 1.5 seconds or less on a phone."
      },
      {
        "title": "Lead capture everywhere",
        "body": "Tap-to-call, short quote forms, online booking and clear calls to action on every page.",
        "get": "More enquiries from the same traffic."
      },
      {
        "title": "SEO foundations",
        "body": "Clean structure, service and city pages, meta data, schema markup and redirects from your old site.",
        "get": "A site that's ready to rank from launch day."
      },
      {
        "title": "Easy to update",
        "body": "Edit text, photos and pages yourself, with training and a simple guide.",
        "get": "Full control, no developer needed for small changes."
      },
      {
        "title": "Tracking & handover",
        "body": "Google Analytics 4, Search Console and call and form tracking set up, with you as owner.",
        "get": "Clear numbers on what your website brings in."
      }
    ],
    "quiz": [
      "Does your site load in under 3 seconds on a phone?",
      "Can visitors call or request a quote in one tap?",
      "Have you updated your site in the last 2 years?"
    ],
    "serviceShortName": "website development",
    "ovTitle": "What is website design and development?",
    "ovParas": [
      "Website design and development is the process of planning, designing and building a website, from layout and copy to code, hosting and launch. For a local business in {{ v.city }}, a good website does three jobs: it shows up on Google, it convinces visitors you're the right choice, and it makes it easy for them to call, book or request a quote.",
      "We design websites for {{ v.city }} trades and home services, clinics, real estate teams, restaurants, professional firms and online stores. If your customers find you online and contact you before they buy, your website is your most important salesperson."
    ],
    "tableTitle": "Website development at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Website design & development"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$2,800 CAD"
      },
      {
        "label": "Typical timeline",
        "value": "3–6 weeks"
      },
      {
        "label": "Platforms",
        "value": "Next.js, WordPress, Shopify"
      },
      {
        "label": "Contract",
        "value": "Fixed-scope project, no lock-in"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for website development",
    "painCards": [
      {
        "title": "It looks dated",
        "body": "Visitors judge your business in seconds. An old site quietly sends them to competitors."
      },
      {
        "title": "It's slow on phones",
        "body": "Most local searches happen on mobile. Slow pages lose people before they read a word."
      },
      {
        "title": "It doesn't bring in work",
        "body": "It looks fine, but the phone doesn't ring and the forms stay empty."
      }
    ],
    "locEyebrow": "Website development in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why website development matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} is a competitive market. Whatever you sell, customers can compare you with a dozen local alternatives in a few taps, and most of them decide within seconds of landing on your site. A slow, dated or confusing website sends them straight to the next result.",
      "Our {{ v.city }} web design projects start with how your local customers search and decide: the neighbourhoods they live in, the questions they ask, and what makes them trust a business. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. local industries, seasonality or a {{ v.city }} client story.]"
    ],
    "areaPrefix": "web-design",
    "typesEyebrow": "Our website development services",
    "typesTitle": "Website development services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Small business websites in {{ v.city }}",
        "body": "Clean, fast 5–15 page sites for service businesses, with clear offers, reviews and tap-to-call on every page."
      },
      {
        "n": "02",
        "title": "Website redesigns in {{ v.city }}",
        "body": "Modern rebuilds of existing sites, with every old URL redirected so you keep the rankings you've already earned."
      },
      {
        "n": "03",
        "title": "WordPress websites in {{ v.city }}",
        "body": "Easy-to-edit sites on WordPress for teams that want to update content themselves, built lean and secure."
      },
      {
        "n": "04",
        "title": "Next.js & headless websites in {{ v.city }}",
        "body": "Ultra-fast sites on Next.js with a headless CMS like Strapi, ideal for growing businesses and complex content."
      },
      {
        "n": "05",
        "title": "E-commerce websites in {{ v.city }}",
        "body": "Shopify and custom storefronts with product SEO, fast checkout and integrations with your inventory and shipping."
      }
    ],
    "incTitle": "Everything in our website development service",
    "procTitle": "Our website development process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Discover",
        "body": "A call and audit to understand your business, customers and competitors."
      },
      {
        "n": "02",
        "title": "Design",
        "body": "Page designs you review and refine with us before we build."
      },
      {
        "n": "03",
        "title": "Build",
        "body": "Development on a private preview link, with content and SEO set up."
      },
      {
        "n": "04",
        "title": "Launch & train",
        "body": "Go live with redirects and tracking, then a walkthrough for your team."
      }
    ],
    "chkTitle": "Is it time to invest in website development?",
    "chkCta": "Get a free website development audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for website development",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Built for leads, not awards",
        "body": "Every layout decision is made to increase calls, bookings and quote requests, and we track them from launch day."
      },
      {
        "title": "SEO from the first wireframe",
        "body": "Page structure, service and city pages, schema and redirects are planned before design starts, not bolted on after."
      },
      {
        "title": "You own everything",
        "body": "Your domain, code, content and accounts are in your name. No lock-in, no hostage websites."
      }
    ],
    "csMetric": "+142%",
    "csTitle": "More inbound quote requests after launching our new site",
    "csQuote": "Our old site loaded slowly and converted nobody. Within 60 days of launch, web inquiries more than doubled.",
    "priceLabel": "Website development starts at",
    "priceAmount": "$2,800",
    "priceUnit": "one-time",
    "priceFactors": [
      "Number of pages and templates",
      "Booking, e-commerce or custom features",
      "Copywriting and photography",
      "Migrating content from your old site"
    ],
    "related": [
      {
        "href": "/services/project-development",
        "tag": "Project development",
        "title": "Websites, mobile apps and software built to grow your business",
        "cta": "Explore project development →"
      },
      {
        "href": "/services/seo",
        "tag": "Search engine optimization",
        "title": "SEO services that bring Canadian businesses more customers",
        "cta": "Explore seo →"
      },
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      }
    ],
    "faqTitle": "Website development in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you meet clients in person in {{ v.city }}?",
        "a": "[Adjust: yes, we meet {{ v.city }} clients in person or over video, whichever is easier for you.]"
      },
      {
        "q": "How much does a website cost in {{ v.city }}?",
        "a": "Most small business websites in {{ v.city }} cost $2,800–$8,500 CAD depending on pages and features. Our projects start at $2,800 with a fixed quote."
      },
      {
        "q": "Can you help my site rank in {{ v.city }}?",
        "a": "Yes. Every site includes on-page SEO, local schema and {{ v.city }} service pages, and we offer ongoing SEO if you want to grow further."
      },
      {
        "q": "How much does a website cost in Canada?",
        "a": "Most small business websites cost $2,800–$8,500 CAD. Our projects start at $2,800, with a fixed quote before work begins."
      },
      {
        "q": "How long does it take to build a website?",
        "a": "Most sites take 3–6 weeks from kickoff to launch, depending on size and how quickly content is ready."
      },
      {
        "q": "WordPress or Next.js: which is better?",
        "a": "WordPress is great if you want to edit everything yourself. Next.js is faster and more secure, and ideal for growing businesses. We'll recommend the right fit."
      },
      {
        "q": "Will I lose my Google rankings when I redesign?",
        "a": "Not if it's done right. We map every old page to its new URL with 301 redirects and keep what's already ranking."
      },
      {
        "q": "Do I own my website?",
        "a": "Yes: the domain, design, code and content are yours."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free website development audit, or book a 15-minute call with our team. No hard sell."
  },
  "mobile-app-development": {
    "slug": "mobile-app-development",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "iOS & Android App Development {{ v.city }} | XYZ Studio",
      "description": "Cross-platform iOS and Android apps built with React Native or Flutter, from MVP to App Store launch, for Canadian businesses and startups.",
      "path": "/services/mobile-app-development",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceMobileApps.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/project-development",
        "label": "Project development"
      }
    ],
    "bcCurrent": "Mobile app development",
    "eyebrow": "Mobile app development",
    "h1": "Mobile app development in {{ v.city }}: iOS and Android",
    "heroIntro": "XYZ Studio designs and builds mobile apps for Canadian businesses and startups. We build cross-platform with React Native or Flutter, so your app runs on iPhone and Android from one codebase, and we handle everything from design to App Store and Google Play launch. Apps start at $8,500. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$8,500",
        "label": "Starting price"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free mobile app development plan",
    "formTitle": "What kind of app are you planning?",
    "opts": [
      "Customer app",
      "Booking or ordering app",
      "Internal team app",
      "Marketplace or platform"
    ],
    "incl": [
      {
        "title": "App strategy & MVP scope",
        "body": "We define the smallest version that delivers real value, so you launch faster.",
        "get": "A clear MVP plan and fixed quote."
      },
      {
        "title": "UX & UI design",
        "body": "Clickable prototypes tested on real phones before development.",
        "get": "An app people find easy to use."
      },
      {
        "title": "Cross-platform development",
        "body": "React Native or Flutter for iOS and Android from one codebase.",
        "get": "Lower cost, faster updates."
      },
      {
        "title": "Backend & admin panel",
        "body": "APIs, databases and an admin dashboard to manage users and content.",
        "get": "Full control of your app."
      },
      {
        "title": "App store launch",
        "body": "App Store and Google Play listings, screenshots, review and release.",
        "get": "A smooth path to launch."
      },
      {
        "title": "Analytics & updates",
        "body": "Crash reporting, analytics and regular updates after launch.",
        "get": "An app that keeps improving."
      }
    ],
    "quiz": [
      "Do customers ask if you have an app?",
      "Would booking, ordering or loyalty work better in an app?",
      "Do you have a clear idea of the first features you need?"
    ],
    "serviceShortName": "mobile app development",
    "ovTitle": "What is mobile app development?",
    "ovParas": [
      "Mobile app development is designing, building and launching apps for phones and tablets. Most businesses today choose cross-platform development, where one codebase powers both iPhone and Android apps, making projects faster and more affordable.",
      "We build apps for {{ v.city }} startups, gyms and studios, clinics, restaurants, real estate teams and service companies with teams in the field."
    ],
    "tableTitle": "Mobile app development at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Mobile app development"
      },
      {
        "label": "Platforms",
        "value": "iOS and Android"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$8,500 CAD"
      },
      {
        "label": "Typical MVP",
        "value": "3–6 weeks"
      },
      {
        "label": "Tech",
        "value": "React Native, Flutter"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for mobile app development",
    "painCards": [
      {
        "title": "Customers expect an app",
        "body": "Competitors offer booking, ordering or loyalty in an app, and you don't."
      },
      {
        "title": "Your idea is stuck",
        "body": "You've had the app idea for months but don't know where to start."
      },
      {
        "title": "A past app went wrong",
        "body": "It was over budget, buggy or never launched."
      }
    ],
    "locEyebrow": "Mobile app development in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why mobile app development matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} customers manage more of their lives from their phones every year: booking appointments, ordering food, tracking memberships. A well-built app keeps your business on their home screen.",
      "We build apps for {{ v.city }} businesses and founders, from customer apps to internal tools. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a {{ v.city }} app you've built or local industries that benefit.]"
    ],
    "areaPrefix": "mobile-app-development",
    "typesEyebrow": "Our mobile app development services",
    "typesTitle": "Mobile app development services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Customer apps in {{ v.city }}",
        "body": "Booking, ordering, loyalty and account apps for your customers."
      },
      {
        "n": "02",
        "title": "Startup MVPs in {{ v.city }}",
        "body": "A focused first version to test your idea with real users."
      },
      {
        "n": "03",
        "title": "Internal team apps in {{ v.city }}",
        "body": "Field service, inspections, scheduling and staff tools."
      },
      {
        "n": "04",
        "title": "Marketplace apps in {{ v.city }}",
        "body": "Two-sided apps connecting customers with providers."
      },
      {
        "n": "05",
        "title": "App redesigns & rescues in {{ v.city }}",
        "body": "Improving or rebuilding apps that are slow, buggy or outdated."
      }
    ],
    "incTitle": "Everything in our mobile app development service",
    "procTitle": "Our mobile app development process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Scope the MVP",
        "body": "Agree on the core features for version one."
      },
      {
        "n": "02",
        "title": "Prototype",
        "body": "Design and test on real devices."
      },
      {
        "n": "03",
        "title": "Build & test",
        "body": "Develop in sprints with test builds on your phone."
      },
      {
        "n": "04",
        "title": "Launch & grow",
        "body": "Release to the stores and plan the next features."
      }
    ],
    "chkTitle": "Is it time to invest in mobile app development?",
    "chkCta": "Get a free mobile app development audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for mobile app development",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "MVP first",
        "body": "We help you launch the right first version, not every feature at once."
      },
      {
        "title": "Built on proven platforms",
        "body": "We've shipped apps with admin panels, payments and thousands of records."
      },
      {
        "title": "Launch support included",
        "body": "We handle the app stores so you don't have to."
      }
    ],
    "csMetric": "18k+",
    "csTitle": "Active gym members onboarded across iOS & Android",
    "csQuote": "Fitfob launched cleanly on both app stores and automated check-ins and class bookings across all 45 partner clubs.",
    "priceLabel": "Mobile app development starts at",
    "priceAmount": "$8,500",
    "priceUnit": "starting",
    "priceFactors": [
      "Number of screens and features",
      "User accounts, payments and notifications",
      "Admin panel and integrations",
      "Design complexity"
    ],
    "related": [
      {
        "href": "/services/custom-software",
        "tag": "Custom web app development",
        "title": "Custom web apps built around how your business works",
        "cta": "Explore custom software & web apps →"
      },
      {
        "href": "/services/website-development",
        "tag": "Website design & development",
        "title": "Website design that turns visitors into customers",
        "cta": "Explore website development →"
      },
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      }
    ],
    "faqTitle": "Mobile app development in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you build apps for {{ v.city }} startups?",
        "a": "Yes. We help {{ v.city }} founders go from idea to app store launch."
      },
      {
        "q": "How much does an app cost in {{ v.city }}?",
        "a": "It depends on features. Apps start at $8,500, with a fixed quote after scoping."
      },
      {
        "q": "Can you help market my app in {{ v.city }}?",
        "a": "Yes, through our SEO, social media and performance marketing services."
      },
      {
        "q": "How much does it cost to build an app in Canada?",
        "a": "Simple apps start around $5,000 CAD; more complex apps range from $5,000 to $25,000. Ours start at $8,500."
      },
      {
        "q": "How long does it take to build an app?",
        "a": "A focused MVP typically takes 3–6 weeks from design to launch."
      },
      {
        "q": "Native or cross-platform?",
        "a": "Cross-platform suits most businesses: one codebase, lower cost. We'll recommend native if your app truly needs it."
      },
      {
        "q": "Do you publish to the App Store and Google Play?",
        "a": "Yes, we handle submission, listings and review."
      },
      {
        "q": "Can you maintain the app after launch?",
        "a": "Yes, with monthly support plans for updates, fixes and OS changes."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free mobile app development audit, or book a 15-minute call with our team. No hard sell."
  },
  "custom-software": {
    "slug": "custom-software",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Custom Software & Web App Development | XYZ Studio",
      "description": "Client portals, booking systems, dashboards and listing platforms built around how your business works, on Next.js, Strapi and PostgreSQL.",
      "path": "/services/custom-software",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceApps.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/project-development",
        "label": "Project development"
      }
    ],
    "bcCurrent": "Custom software & web apps",
    "eyebrow": "Custom web app development",
    "h1": "Custom web app development in {{ v.city }}",
    "heroIntro": "XYZ Studio builds custom web applications for Canadian businesses, including client portals, booking systems, dashboards and listing platforms. Our team has built real estate (MLS®), music distribution and gym management platforms on modern stacks like Next.js and Strapi. Projects start at $6,500. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$6,500",
        "label": "Starting price"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free custom software & web apps plan",
    "formTitle": "What do you want to build?",
    "opts": [
      "Client or staff portal",
      "Booking or scheduling tool",
      "Listing or marketplace platform",
      "Something else"
    ],
    "incl": [
      {
        "title": "Discovery & planning",
        "body": "We map your workflow, users and must-haves before writing code.",
        "get": "A clear scope, timeline and fixed quote."
      },
      {
        "title": "UX & interface design",
        "body": "Screens your team and clients actually enjoy using.",
        "get": "Clickable designs before development."
      },
      {
        "title": "Development",
        "body": "Built on Next.js, Strapi, PostgreSQL and other proven tools.",
        "get": "Fast, secure, scalable software."
      },
      {
        "title": "Integrations",
        "body": "Connect payments, CRMs, email, calendars and data feeds like CREA DDF®.",
        "get": "One system instead of five."
      },
      {
        "title": "Hosting & security",
        "body": "Cloud hosting, backups, monitoring and access control set up properly.",
        "get": "Peace of mind from day one."
      },
      {
        "title": "Support & growth",
        "body": "Ongoing improvements, new features and support as you grow.",
        "get": "A partner, not a one-off build."
      }
    ],
    "quiz": [
      "Do you rely on spreadsheets to run key parts of your business?",
      "Do your tools fail to connect to each other?",
      "Do clients ask for a portal or online booking?"
    ],
    "serviceShortName": "custom software & web apps",
    "ovTitle": "What is a custom web app?",
    "ovParas": [
      "A custom web app is software that runs in a browser and is built specifically for how your business works, such as a client portal, booking system, internal dashboard or listing platform. Unlike off-the-shelf software, it fits your workflow, connects your tools and grows with you.",
      "We build custom software for {{ v.city }} real estate brokerages, clinics, gyms, agencies, logistics and service companies, and startups launching new platforms."
    ],
    "tableTitle": "Custom software & web apps at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Custom web app development"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$6,500 CAD"
      },
      {
        "label": "Typical timeline",
        "value": "3–6 weeks for a first version"
      },
      {
        "label": "Stack",
        "value": "Next.js, Strapi, PostgreSQL"
      },
      {
        "label": "Ownership",
        "value": "You own the code"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for custom software & web apps",
    "painCards": [
      {
        "title": "Too many spreadsheets",
        "body": "Your team juggles tools that don't talk to each other."
      },
      {
        "title": "Off-the-shelf doesn't fit",
        "body": "Generic software forces you to work its way, not yours."
      },
      {
        "title": "Manual work that should be automatic",
        "body": "Hours lost every week to copying, chasing and checking."
      }
    ],
    "locEyebrow": "Custom software & web apps in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why custom software & web apps matters for {{ v.city }} businesses",
    "locParas": [
      "Many {{ v.city }} businesses run on a patchwork of spreadsheets, email and subscriptions that don't talk to each other. As they grow, that patchwork costs hours every week and makes mistakes more likely.",
      "We build web apps for {{ v.city }} companies that have outgrown generic tools. Our team has built real estate (MLS®), music distribution and gym management platforms. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. local industries you build for or a {{ v.city }} client project.]"
    ],
    "areaPrefix": "apps",
    "typesEyebrow": "Our custom software & web apps services",
    "typesTitle": "Custom software & web apps services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Client portals in {{ v.city }}",
        "body": "Secure areas where clients log in to see projects, documents, invoices and updates."
      },
      {
        "n": "02",
        "title": "Booking & scheduling systems in {{ v.city }}",
        "body": "Online booking with calendars, reminders, payments and staff availability."
      },
      {
        "n": "03",
        "title": "Internal dashboards & tools in {{ v.city }}",
        "body": "HR, task, inventory and reporting tools built around how your team works."
      },
      {
        "n": "04",
        "title": "Listing & marketplace platforms in {{ v.city }}",
        "body": "Property, product or service listings with search, filters, alerts and data feeds like CREA DDF®."
      },
      {
        "n": "05",
        "title": "Integrations & automation in {{ v.city }}",
        "body": "Connecting payments, CRMs, email and accounting tools to remove manual work."
      }
    ],
    "incTitle": "Everything in our custom software & web apps service",
    "procTitle": "Our custom software & web apps process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Discover",
        "body": "Workshops to map your users, workflow and goals."
      },
      {
        "n": "02",
        "title": "Design",
        "body": "Clickable prototype you test before we build."
      },
      {
        "n": "03",
        "title": "Build in sprints",
        "body": "Working software every 2 weeks, with your feedback."
      },
      {
        "n": "04",
        "title": "Launch & support",
        "body": "Go live, train your team and keep improving."
      }
    ],
    "chkTitle": "Is it time to invest in custom software & web apps?",
    "chkCta": "Get a free custom software & web apps audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for custom software & web apps",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Proven platforms",
        "body": "We've shipped real production platforms, not just prototypes."
      },
      {
        "title": "Modern, open stack",
        "body": "Next.js, Strapi, PostgreSQL and cloud hosting you can own and extend."
      },
      {
        "title": "Fixed scope, phased delivery",
        "body": "A clear quote after discovery, and working software delivered in phases."
      }
    ],
    "csMetric": "20+ hrs",
    "csTitle": "Saved per week with a custom operations portal",
    "csQuote": "Replacing five disconnected spreadsheets with one custom web app cut manual data entry and kept every branch synced.",
    "priceLabel": "Custom software & web apps starts at",
    "priceAmount": "$6,500",
    "priceUnit": "starting",
    "priceFactors": [
      "Number of user types and screens",
      "Integrations and data sources",
      "Security and compliance needs",
      "Ongoing support level"
    ],
    "related": [
      {
        "href": "/services/project-development",
        "tag": "Project development",
        "title": "Websites, mobile apps and software built to grow your business",
        "cta": "Explore project development →"
      },
      {
        "href": "/services/mobile-app-development",
        "tag": "Mobile app development",
        "title": "Mobile app development for iOS and Android",
        "cta": "Explore mobile app development →"
      },
      {
        "href": "/services/website-development",
        "tag": "Website design & development",
        "title": "Website design that turns visitors into customers",
        "cta": "Explore website development →"
      }
    ],
    "faqTitle": "Custom software & web apps in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you work with {{ v.city }} startups?",
        "a": "Yes. We help {{ v.city }} founders scope, design and launch a first version, then grow it."
      },
      {
        "q": "How much does custom software cost in {{ v.city }}?",
        "a": "It depends on scope. Projects start at $6,500, with a fixed quote after discovery."
      },
      {
        "q": "Can we meet in person in {{ v.city }}?",
        "a": "[Adjust: yes, for workshops and kickoffs, with ongoing work over video.]"
      },
      {
        "q": "How much does a custom web app cost?",
        "a": "It depends on scope. Projects start at $6,500, and you get a fixed quote after discovery."
      },
      {
        "q": "How long does it take?",
        "a": "Smaller tools take 3–6 weeks. Larger platforms are built in phases over [X–Y] months."
      },
      {
        "q": "Who owns the code?",
        "a": "You do. You get the source code and full access to your accounts."
      },
      {
        "q": "Can you work with our existing systems?",
        "a": "Usually, yes. We integrate with most tools through APIs or data imports."
      },
      {
        "q": "Do you offer support after launch?",
        "a": "Yes, with monthly support plans for updates, fixes and new features."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free custom software & web apps audit, or book a 15-minute call with our team. No hard sell."
  },
  "seo": {
    "slug": "seo",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "SEO Services in {{ v.city }}: SEO, AEO & GEO | XYZ Studio",
      "description": "Rank on Google, Google Maps and AI search. Technical SEO, content, local SEO, AEO and GEO with monthly reporting. No long-term contracts.",
      "path": "/services/seo",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceSEO.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      }
    ],
    "bcCurrent": "SEO",
    "eyebrow": "Search engine optimization",
    "h1": "SEO services in {{ v.city }} that bring you more customers",
    "heroIntro": "XYZ Studio's SEO services help Canadian businesses get found on Google, Google Maps and AI search tools like ChatGPT. We cover technical SEO, content, local SEO, AEO and GEO, and report on rankings, traffic and leads every month. Monthly SEO starts at $1,500, with no long-term contract. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,500",
        "label": "Starting per month"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free seo plan",
    "formTitle": "Roughly how many keywords do you want to rank for?",
    "opts": [
      "Up to 10",
      "10–30",
      "30–100",
      "100+ or not sure"
    ],
    "incl": [
      {
        "title": "Keyword & competitor research",
        "body": "We find the searches your buyers make and what it takes to beat the sites ranking today.",
        "get": "A clear keyword map for every page."
      },
      {
        "title": "Technical SEO",
        "body": "Site speed, crawl errors, indexing, structured data and Core Web Vitals fixed and monitored.",
        "get": "A site Google can crawl and trust."
      },
      {
        "title": "On-page optimization",
        "body": "Titles, headings, content and internal links tuned for each target search.",
        "get": "Pages that match what searchers want."
      },
      {
        "title": "Content that ranks",
        "body": "Service pages, city pages and guides that answer real customer questions.",
        "get": "4–8 new or improved pages every month."
      },
      {
        "title": "Authority building",
        "body": "Quality Canadian links, citations and digital PR that build trust in your site.",
        "get": "Stronger rankings that last."
      },
      {
        "title": "Reporting that makes sense",
        "body": "Rankings, traffic, calls and form fills in one plain-English monthly report.",
        "get": "A monthly call to review results and next steps."
      }
    ],
    "quiz": [
      "Do you rank on page one for your main service + city?",
      "Does each of your services have its own page?",
      "Do you know which searches bring you leads?"
    ],
    "serviceShortName": "seo",
    "ovTitle": "What is SEO?",
    "ovParas": [
      "SEO (search engine optimization) is the work of improving your website so it ranks higher on Google for the searches your customers make. It combines technical fixes, helpful content and trusted links. For {{ v.city }} businesses, good SEO means showing up on page one when nearby customers search for what you sell, without paying for every click.",
      "Our SEO clients in {{ v.city }} include trades, clinics, law and accounting firms, real estate teams, restaurants and e-commerce brands. SEO works best for businesses whose customers search before they buy, and where one new customer is worth a meaningful amount."
    ],
    "tableTitle": "SEO at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "SEO, local SEO, AEO & GEO"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$1,500 CAD/month"
      },
      {
        "label": "First results",
        "value": "Typically [X–Y] months"
      },
      {
        "label": "Reporting",
        "value": "Monthly report + strategy call"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for seo",
    "painCards": [
      {
        "title": "You're stuck on page two",
        "body": "Almost nobody scrolls past page one, so your competitors get the clicks."
      },
      {
        "title": "Traffic, but the wrong kind",
        "body": "Visitors arrive, but they aren't looking to buy what you sell."
      },
      {
        "title": "No idea what's working",
        "body": "You pay for SEO but can't see what it's bringing in."
      }
    ],
    "locEyebrow": "SEO in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why seo matters for {{ v.city }} businesses",
    "locParas": [
      "Search results in {{ v.city }} are crowded. For most services, the top three organic results and the Maps pack take the large majority of clicks, and everyone else fights over what's left. Ranking on page two is, in practice, the same as not ranking at all.",
      "Our {{ v.city }} SEO campaigns focus on the searches that actually bring in revenue: service + city searches, “near me” searches and the questions buyers ask before they choose. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. competitive industries, local search trends or a {{ v.city }} client result.]"
    ],
    "areaPrefix": "seo",
    "typesEyebrow": "Our seo services",
    "typesTitle": "SEO services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Local SEO & Google Business Profile in {{ v.city }}",
        "body": "Rank in the Google Maps pack and “near me” searches with an optimized profile, reviews and local pages.",
        "href": "/services/seo/local-seo",
        "cta": "Explore local seo & google business profile →"
      },
      {
        "n": "02",
        "title": "AEO & GEO (AI search optimization) in {{ v.city }}",
        "body": "Get recommended by ChatGPT, Gemini, Perplexity and Google AI Overviews.",
        "href": "/services/seo/aeo-geo",
        "cta": "Explore aeo & geo →"
      },
      {
        "n": "03",
        "title": "Technical SEO in {{ v.city }}",
        "body": "Crawling, indexing, site speed, Core Web Vitals and structured data fixed and monitored."
      },
      {
        "n": "04",
        "title": "Content & on-page SEO in {{ v.city }}",
        "body": "Service pages, city pages and guides that answer what your customers ask."
      },
      {
        "n": "05",
        "title": "Link building & e-commerce SEO in {{ v.city }}",
        "body": "Authority from relevant Canadian sites, plus category and product SEO for online stores."
      }
    ],
    "incTitle": "Everything in our seo service",
    "procTitle": "Our seo process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "A full technical, content and competitor audit of your site."
      },
      {
        "n": "02",
        "title": "Strategy",
        "body": "A keyword map and 90-day plan focused on the quickest wins."
      },
      {
        "n": "03",
        "title": "Optimize & create",
        "body": "Fixes, page improvements and new content every month."
      },
      {
        "n": "04",
        "title": "Report & refine",
        "body": "Monthly reporting, then more effort where it's paying off."
      }
    ],
    "chkTitle": "Is it time to invest in seo?",
    "chkCta": "Get a free seo audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for seo",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Leads over vanity metrics",
        "body": "We report on calls, forms and revenue-driving rankings, not just traffic charts or keyword counts."
      },
      {
        "title": "Month to month",
        "body": "No long-term contracts. If we don't deliver value, you're free to leave. [Adjust to your terms.]"
      },
      {
        "title": "Built for AI search too",
        "body": "Every page we optimize is also structured for Google AI Overviews and tools like ChatGPT."
      }
    ],
    "csMetric": "+210%",
    "csTitle": "Growth in organic search traffic for Westcoast Dental",
    "csQuote": "Fixing our site structure and targeting high-intent treatment pages turned Google into our #1 source of new patients.",
    "priceLabel": "SEO starts at",
    "priceAmount": "$1,500",
    "priceUnit": "per month",
    "priceFactors": [
      "How competitive your industry and cities are",
      "Number of keywords and locations",
      "Content volume each month",
      "Current state of your website"
    ],
    "related": [
      {
        "href": "/services/social-media-marketing",
        "tag": "Social media optimization & marketing (SMO)",
        "title": "Social media marketing that builds your brand and brings in customers",
        "cta": "Explore social media marketing →"
      },
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/project-development",
        "tag": "Project development",
        "title": "Websites, mobile apps and software built to grow your business",
        "cta": "Explore project development →"
      }
    ],
    "faqTitle": "SEO in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you only do SEO for {{ v.city }} businesses?",
        "a": "No. We work across Canada, but we know the {{ v.city }} market well and build campaigns around local search behaviour."
      },
      {
        "q": "How much does SEO cost in {{ v.city }}?",
        "a": "SEO in {{ v.city }} usually ranges from $5,000 to $25,000 CAD per month depending on competition. Ours starts at $1,500/month."
      },
      {
        "q": "Can you rank me in nearby cities too?",
        "a": "Yes, with dedicated service and city pages for each area you serve around {{ v.city }}."
      },
      {
        "q": "How long does SEO take to work?",
        "a": "Quick wins can show within weeks, but most businesses see meaningful growth in [X–Y] months."
      },
      {
        "q": "How much does SEO cost in Canada?",
        "a": "Monthly SEO typically ranges from $5,000 to $25,000 CAD. Ours starts at $1,500 per month."
      },
      {
        "q": "Do you guarantee first place on Google?",
        "a": "No honest agency can. We commit to the work, the transparency and the results we can measure together."
      },
      {
        "q": "Do I need a contract?",
        "a": "No. SEO is month to month. We earn your business every month. [Adjust to your terms.]"
      },
      {
        "q": "What's included in the monthly report?",
        "a": "Rankings, organic traffic, calls and form fills from search, what we did and what's next."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free seo audit, or book a 15-minute call with our team. No hard sell."
  },
  "seo/local-seo": {
    "slug": "seo/local-seo",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Local SEO & Google Business Profile {{ v.city }} | XYZ Studio",
      "description": "Get into the Google Maps pack with an optimized Google Business Profile, consistent listings, more reviews and local landing pages.",
      "path": "/services/seo/local-seo",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceLocalSEO.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/seo",
        "label": "SEO"
      }
    ],
    "bcCurrent": "Local SEO",
    "eyebrow": "Local SEO & Google Business Profile",
    "h1": "Local SEO in {{ v.city }} that puts you on the map",
    "heroIntro": "XYZ Studio's local SEO service gets Canadian businesses into the Google Maps pack and local search results. We optimize your Google Business Profile, clean up your listings, build a steady stream of reviews and create local landing pages. Local SEO starts at $1,200 per month. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,200",
        "label": "Starting per month"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free local seo plan",
    "formTitle": "How many locations or service areas do you have?",
    "opts": [
      "One location",
      "2–3 locations",
      "4–10 locations",
      "Service area, no storefront"
    ],
    "incl": [
      {
        "title": "Google Business Profile",
        "body": "Categories, services, photos, posts and Q&A fully optimized and kept up to date.",
        "get": "A profile that wins clicks and calls."
      },
      {
        "title": "Listings cleanup",
        "body": "Consistent name, address and phone across Canadian directories, Apple Maps, Bing and Yelp.",
        "get": "One clear identity everywhere."
      },
      {
        "title": "Review engine",
        "body": "A simple text or email system that makes it easy for happy customers to leave reviews.",
        "get": "More fresh reviews every month."
      },
      {
        "title": "Local landing pages",
        "body": "Pages for each city or neighbourhood you serve, written for local searchers.",
        "get": "Rankings beyond your own postal code."
      },
      {
        "title": "Local links",
        "body": "Mentions from local organizations, news and associations.",
        "get": "Stronger local authority."
      },
      {
        "title": "Call & direction tracking",
        "body": "Track calls, direction requests and website visits from your profile.",
        "get": "Know exactly what Maps brings in."
      }
    ],
    "quiz": [
      "Do you appear in the top 3 on Google Maps for your main service?",
      "Have you received a new Google review this month?",
      "Are your address and phone the same on every listing?"
    ],
    "serviceShortName": "local seo",
    "ovTitle": "What is local SEO?",
    "ovParas": [
      "Local SEO is the process of improving your visibility in location-based searches, especially the Google Maps pack and “near me” results. It covers your Google Business Profile, reviews, business listings and local pages. For {{ v.city }} businesses, it's often the fastest way to get more calls from nearby customers.",
      "Local SEO is essential for {{ v.city }} businesses that serve customers nearby: plumbers, electricians, dentists, physios, restaurants, salons, law firms, realtors and retail stores. If people search “near me” for what you do, local SEO matters."
    ],
    "tableTitle": "Local SEO at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Local SEO & Google Business Profile"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }}"
      },
      {
        "label": "Starting price",
        "value": "$1,200 CAD/month"
      },
      {
        "label": "First results",
        "value": "Often within 2 weeks"
      },
      {
        "label": "Includes",
        "value": "Profile, listings, reviews, local pages"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for local seo",
    "painCards": [
      {
        "title": "Competitors show up on the map, not you",
        "body": "The Maps pack gets most local clicks, and you're not in it."
      },
      {
        "title": "Your listings don't match",
        "body": "Old addresses and phone numbers confuse customers and Google."
      },
      {
        "title": "Too few reviews",
        "body": "Customers trust businesses with more recent, positive reviews."
      }
    ],
    "locEyebrow": "Local SEO in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why local seo matters for {{ v.city }} businesses",
    "locParas": [
      "When someone in {{ v.city }} searches for a service, Google usually shows a map with three businesses before any regular results. Those three spots get a large share of calls, direction requests and website visits. If you're not in them, most local customers never see you.",
      "We optimize your presence for the specific parts of {{ v.city }} you serve, from your Google Business Profile categories to neighbourhood landing pages. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. key neighbourhoods, local directories or a {{ v.city }} Maps ranking result.]"
    ],
    "areaPrefix": "local-seo",
    "typesEyebrow": "Our local seo services",
    "typesTitle": "Local SEO services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Google Business Profile optimization in {{ v.city }}",
        "body": "Categories, services, products, photos, posts, Q&A and hours, set up to win clicks and calls."
      },
      {
        "n": "02",
        "title": "Citation & listing management in {{ v.city }}",
        "body": "Consistent name, address and phone on Canadian directories, Apple Maps, Bing Places and Yelp."
      },
      {
        "n": "03",
        "title": "Review generation in {{ v.city }}",
        "body": "A simple request system that helps happy customers leave reviews, plus guidance on responding well."
      },
      {
        "n": "04",
        "title": "Neighbourhood & city pages in {{ v.city }}",
        "body": "Local landing pages for each area you serve around {{ v.city }}, written for real local searchers."
      },
      {
        "n": "05",
        "title": "Multi-location local SEO in {{ v.city }}",
        "body": "Profiles, pages and reporting for businesses with several locations across {{ v.prov }} or Canada."
      }
    ],
    "incTitle": "Everything in our local seo service",
    "procTitle": "Our local seo process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Local audit",
        "body": "Check your profile, listings, reviews and Maps rankings across your area."
      },
      {
        "n": "02",
        "title": "Fix & optimize",
        "body": "Clean up listings and fully optimize your Google Business Profile."
      },
      {
        "n": "03",
        "title": "Grow reviews & pages",
        "body": "Launch your review system and local landing pages."
      },
      {
        "n": "04",
        "title": "Track & report",
        "body": "Monthly Maps rankings, calls and direction requests."
      }
    ],
    "chkTitle": "Is it time to invest in local seo?",
    "chkCta": "Get a free local seo audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for local seo",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Real reviews only",
        "body": "We never buy or fake reviews. We make it easy for genuine customers to share their experience."
      },
      {
        "title": "Maps rank tracking",
        "body": "We track your Maps rankings across a grid of {{ v.city }} locations, not just from one spot."
      },
      {
        "title": "Connected to your website",
        "body": "Your profile and website work together, so Google trusts both."
      }
    ],
    "csMetric": "Top 3",
    "csTitle": "Google Maps pack rankings for Pacific Coast Plumbing",
    "csQuote": "Within 90 days we ranked in the local 3-pack across Metro Vancouver and stopped paying for shared lead directories.",
    "priceLabel": "Local SEO starts at",
    "priceAmount": "$1,200",
    "priceUnit": "per month",
    "priceFactors": [
      "Number of locations",
      "Number of service areas or cities",
      "How many listings need cleanup",
      "Competition in your area"
    ],
    "related": [
      {
        "href": "/services/seo",
        "tag": "Search engine optimization",
        "title": "SEO services that bring Canadian businesses more customers",
        "cta": "Explore seo →"
      },
      {
        "href": "/services/seo/aeo-geo",
        "tag": "AI search optimization (AEO / GEO)",
        "title": "Get your business recommended by ChatGPT and Google AI",
        "cta": "Explore aeo & geo (ai search) →"
      },
      {
        "href": "/services/performance-marketing/google-ads",
        "tag": "Google Ads management",
        "title": "Google Ads management that brings in ready-to-buy customers",
        "cta": "Explore google ads →"
      }
    ],
    "faqTitle": "Local SEO in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "How do I rank in the Google Maps pack in {{ v.city }}?",
        "a": "Relevance, distance and prominence matter most: a fully optimized profile, consistent listings, steady reviews and a strong local website."
      },
      {
        "q": "Which areas of {{ v.city }} can you target?",
        "a": "We build pages for the neighbourhoods and nearby cities you serve, such as [AREA], [AREA] and [AREA]."
      },
      {
        "q": "I'm a service-area business with no storefront. Can I still rank in {{ v.city }}?",
        "a": "Yes. Google supports service-area businesses. We set up your profile and pages to reflect the areas you cover."
      },
      {
        "q": "What is the Google Maps pack?",
        "a": "The map with three businesses that appears at the top of many local searches. It gets a large share of local clicks and calls."
      },
      {
        "q": "Can I rank in cities where I don't have an office?",
        "a": "Not in the Maps pack in most cases, but local landing pages can rank in regular results for nearby cities."
      },
      {
        "q": "How do you get more reviews?",
        "a": "We set up a simple request system and timing that makes it easy for happy customers. We never buy or fake reviews."
      },
      {
        "q": "How fast does local SEO work?",
        "a": "Profile and listing fixes often show results within 2 weeks. Bigger gains build over [X–Y] months."
      },
      {
        "q": "Do I need a website for local SEO?",
        "a": "It helps a lot. Google uses your website to confirm what you do and where."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free local seo audit, or book a 15-minute call with our team. No hard sell."
  },
  "seo/aeo-geo": {
    "slug": "seo/aeo-geo",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "AEO & GEO: Get Recommended by ChatGPT | XYZ Studio",
      "description": "AI search optimization that helps ChatGPT, Gemini, Perplexity and Google AI Overviews understand and recommend your business. Plans from $1,800/mo.",
      "path": "/services/seo/aeo-geo",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceAISearch.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/seo",
        "label": "SEO"
      }
    ],
    "bcCurrent": "AEO & GEO (AI search)",
    "eyebrow": "AI search optimization (AEO / GEO)",
    "h1": "AI search optimization in {{ v.city }}: get recommended by ChatGPT and Google AI",
    "heroIntro": "XYZ Studio's AI search optimization (also called AEO or GEO) helps Canadian businesses get understood and recommended by ChatGPT, Gemini, Perplexity and Google AI Overviews. We restructure your content to answer questions directly, add structured data, and make your business information consistent across the web. Plans start at $1,800 per month. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,800",
        "label": "Starting per month"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free aeo & geo (ai search) plan",
    "formTitle": "Where do you want AI tools to recommend you?",
    "opts": [
      "In one city",
      "In a few cities",
      "Across my province",
      "Across Canada"
    ],
    "incl": [
      {
        "title": "AI visibility audit",
        "body": "We test how ChatGPT, Gemini, Perplexity and Google AI describe your business and competitors today.",
        "get": "A clear picture of where you stand."
      },
      {
        "title": "Answer-first content",
        "body": "Rewrites that lead with direct answers on services, pricing, areas and process.",
        "get": "Pages AI tools can quote with confidence."
      },
      {
        "title": "Structured data",
        "body": "Organization, LocalBusiness, Service, FAQ and Review schema across your site.",
        "get": "Machine-readable facts about your business."
      },
      {
        "title": "Entity consistency",
        "body": "Matching details on Google, directories, social profiles and industry sites.",
        "get": "One trusted version of your business everywhere."
      },
      {
        "title": "Citations & mentions",
        "body": "Getting your business mentioned on the sources AI tools rely on.",
        "get": "More reasons for AI to recommend you."
      },
      {
        "title": "AI visibility tracking",
        "body": "Regular checks of key prompts to see where and how you're mentioned.",
        "get": "Progress you can see month to month."
      }
    ],
    "quiz": [
      "Does ChatGPT mention you when asked for your service in your city?",
      "Do your service pages answer price and timing questions directly?",
      "Does your site use schema markup?"
    ],
    "serviceShortName": "aeo & geo (ai search)",
    "ovTitle": "What is AI search optimization (AEO / GEO)?",
    "ovParas": [
      "AI search optimization, also called answer engine optimization (AEO) or generative engine optimization (GEO), is making your business easy for AI tools like ChatGPT, Gemini, Perplexity and Google AI Overviews to understand, trust and recommend. It focuses on clear answers, structured data and consistent information about your business across the web.",
      "AI search optimization helps any {{ v.city }} business that customers research before buying, especially professional services, clinics, home services, real estate and e-commerce brands competing on trust."
    ],
    "tableTitle": "AEO & GEO (AI search) at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "AI search optimization (AEO / GEO)"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$1,800 CAD/month"
      },
      {
        "label": "Covers",
        "value": "ChatGPT, Gemini, Perplexity, Google AI"
      },
      {
        "label": "Reporting",
        "value": "Monthly AI visibility report"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for aeo & geo (ai search)",
    "painCards": [
      {
        "title": "AI never mentions you",
        "body": "Customers ask ChatGPT for recommendations, and your competitors get named instead."
      },
      {
        "title": "AI gets your details wrong",
        "body": "Old hours, wrong services or the wrong city: AI repeats what it finds."
      },
      {
        "title": "Your pages don't answer questions",
        "body": "AI quotes clear, direct answers. Vague marketing copy gets skipped."
      }
    ],
    "locEyebrow": "AEO & GEO (AI search) in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why aeo & geo (ai search) matters for {{ v.city }} businesses",
    "locParas": [
      "More {{ v.city }} customers now ask AI tools for recommendations instead of scrolling search results: “Who's a reliable plumber near me?” or “What's the best physio clinic in {{ v.city }}?” These tools usually name only a handful of businesses, and they pull those names from sources they already trust.",
      "We audit what AI tools say about your business and your {{ v.city }} competitors today, then fix the gaps. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. which local sources AI tools cite, or a {{ v.city }} client now appearing in AI answers.]"
    ],
    "areaPrefix": "ai-search",
    "typesEyebrow": "Our aeo & geo (ai search) services",
    "typesTitle": "AEO & GEO (AI search) services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "AI visibility audits in {{ v.city }}",
        "body": "Testing the prompts your customers use across ChatGPT, Gemini, Perplexity and Google AI, and recording who gets named."
      },
      {
        "n": "02",
        "title": "Answer-first content in {{ v.city }}",
        "body": "Restructuring service pages to lead with direct answers on what you do, where, prices and timelines."
      },
      {
        "n": "03",
        "title": "Schema & structured data in {{ v.city }}",
        "body": "Organization, LocalBusiness, Service, FAQ and Review markup so machines can read your key facts."
      },
      {
        "n": "04",
        "title": "Entity & brand consistency in {{ v.city }}",
        "body": "Aligning your details across Google, directories, social profiles, Wikidata-style sources and industry sites."
      },
      {
        "n": "05",
        "title": "Mentions & citations in {{ v.city }}",
        "body": "Earning coverage on the reviews sites, directories and publications AI tools rely on."
      }
    ],
    "incTitle": "Everything in our aeo & geo (ai search) service",
    "procTitle": "Our aeo & geo (ai search) process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Prompt audit",
        "body": "Test the questions your customers ask AI tools, and see who gets named."
      },
      {
        "n": "02",
        "title": "Fix the facts",
        "body": "Make your business details consistent across the web."
      },
      {
        "n": "03",
        "title": "Restructure content",
        "body": "Answer-first pages and schema on your key services."
      },
      {
        "n": "04",
        "title": "Track & expand",
        "body": "Monitor AI mentions and cover more questions over time."
      }
    ],
    "chkTitle": "Is it time to invest in aeo & geo (ai search)?",
    "chkCta": "Get a free aeo & geo (ai search) audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for aeo & geo (ai search)",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Measured, not guessed",
        "body": "We track a fixed set of prompts over time so you can see real changes in AI mentions."
      },
      {
        "title": "SEO and AI together",
        "body": "AI tools lean on pages that already rank well, so we strengthen both at once."
      },
      {
        "title": "No false promises",
        "body": "Nobody controls AI answers. We improve the signals they rely on and report honestly."
      }
    ],
    "csMetric": "3.4×",
    "csTitle": "More AI search citations in ChatGPT & Perplexity",
    "csQuote": "Customers now tell us they found our clinic because ChatGPT recommended us by name for Vancouver treatment queries.",
    "priceLabel": "AEO & GEO (AI search) starts at",
    "priceAmount": "$1,800",
    "priceUnit": "per month",
    "priceFactors": [
      "Number of services and locations",
      "How much content needs restructuring",
      "Number of listings to align",
      "How many prompts we track"
    ],
    "related": [
      {
        "href": "/services/seo",
        "tag": "Search engine optimization",
        "title": "SEO services that bring Canadian businesses more customers",
        "cta": "Explore seo →"
      },
      {
        "href": "/services/seo/local-seo",
        "tag": "Local SEO & Google Business Profile",
        "title": "Local SEO that puts you on the map in your city",
        "cta": "Explore local seo →"
      },
      {
        "href": "/services/social-media-marketing",
        "tag": "Social media optimization & marketing (SMO)",
        "title": "Social media marketing that builds your brand and brings in customers",
        "cta": "Explore social media marketing →"
      }
    ],
    "faqTitle": "AEO & GEO (AI search) in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Does ChatGPT recommend local {{ v.city }} businesses?",
        "a": "Yes. When asked for local recommendations it often names specific businesses, drawing on reviews, directories and websites."
      },
      {
        "q": "How do I find out what AI says about my {{ v.city }} business?",
        "a": "Ask ChatGPT and Google for your service in {{ v.city }}, or let us run a full prompt audit for you."
      },
      {
        "q": "Is AI search optimization worth it for a small {{ v.city }} business?",
        "a": "If customers research before buying, yes. It also strengthens your regular SEO and Google Business Profile."
      },
      {
        "q": "What is AI search optimization?",
        "a": "Making your business easy for AI tools like ChatGPT, Gemini and Google AI Overviews to understand, trust and recommend."
      },
      {
        "q": "What's the difference between AEO, GEO and SEO?",
        "a": "SEO helps you rank in search results. AEO and GEO help AI tools quote and recommend you. The foundations overlap, and we cover both."
      },
      {
        "q": "Can you guarantee ChatGPT will recommend me?",
        "a": "No one can. We strengthen the signals these tools rely on and track progress over time."
      },
      {
        "q": "Is AI search replacing Google?",
        "a": "Not entirely, but more customers now start with AI tools, and Google itself shows AI answers. Being visible in both matters."
      },
      {
        "q": "Do I still need regular SEO?",
        "a": "Yes. AI tools often draw on pages that already rank well, so strong SEO supports AI visibility."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free aeo & geo (ai search) audit, or book a 15-minute call with our team. No hard sell."
  },
  "social-media-marketing": {
    "slug": "social-media-marketing",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Social Media Marketing (SMO) in {{ v.city }} | XYZ Studio",
      "description": "Strategy, content creation, reels and community management for Instagram, Facebook, LinkedIn, TikTok and YouTube Shorts. Monthly plans from $1,400.",
      "path": "/services/social-media-marketing",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceSMO.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      }
    ],
    "bcCurrent": "Social media marketing",
    "eyebrow": "Social media optimization & marketing (SMO)",
    "h1": "Social media marketing in {{ v.city }} that grows your business",
    "heroIntro": "XYZ Studio's social media team manages and grows your presence on Instagram, Facebook, LinkedIn, TikTok and YouTube Shorts. We plan your content, create posts, reels and short videos, publish on schedule, engage with your audience and report on what's working. Social media management starts at $1,400 per month. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,400",
        "label": "Starting per month"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free social media marketing plan",
    "formTitle": "Which platforms matter most to you?",
    "opts": [
      "Instagram & Facebook",
      "LinkedIn",
      "TikTok & YouTube Shorts",
      "All of them"
    ],
    "incl": [
      {
        "title": "Social media strategy",
        "body": "Goals, audiences, content pillars and a posting plan for each platform.",
        "get": "A clear plan built around your business."
      },
      {
        "title": "Content creation",
        "body": "Branded post designs, carousels, reels and short-form videos.",
        "get": "Scroll-stopping content every month."
      },
      {
        "title": "Scheduling & publishing",
        "body": "Posts published at the best times on every platform you use.",
        "get": "Consistent presence without the stress."
      },
      {
        "title": "Profile optimization",
        "body": "Bios, links, highlights, pinned posts and business details set up to convert.",
        "get": "Profiles that turn visitors into followers and leads."
      },
      {
        "title": "Community management",
        "body": "Replying to comments and messages in your brand voice.",
        "get": "Faster responses, happier customers."
      },
      {
        "title": "Monthly reporting",
        "body": "Reach, engagement, followers, clicks and enquiries from social.",
        "get": "Know what's working and why."
      }
    ],
    "quiz": [
      "Do you post at least 3 times a week?",
      "Do you publish reels or short videos?",
      "Do you know how many enquiries come from social media?"
    ],
    "serviceShortName": "social media marketing",
    "ovTitle": "What is social media marketing (SMO)?",
    "ovParas": [
      "Social media marketing, often called SMO (social media optimization), is using platforms like Instagram, Facebook, LinkedIn, TikTok and YouTube to build awareness, trust and demand for your business. It combines strategy, content creation, publishing, engagement and measurement.",
      "Social media marketing works for {{ v.city }} restaurants, salons, gyms, clinics, real estate agents, retailers, trades and B2B firms building trust with their audience."
    ],
    "tableTitle": "Social media marketing at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Social media marketing (SMO)"
      },
      {
        "label": "Platforms",
        "value": "Instagram, Facebook, LinkedIn, TikTok, YouTube Shorts"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$1,400 CAD/month"
      },
      {
        "label": "Includes",
        "value": "Strategy, content, publishing, reporting"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for social media marketing",
    "painCards": [
      {
        "title": "You post when you remember",
        "body": "Inconsistent posting means your audience forgets you."
      },
      {
        "title": "Posts get no engagement",
        "body": "Likes and comments are flat, and nothing turns into enquiries."
      },
      {
        "title": "No time to create content",
        "body": "Reels, videos and designs take hours you don't have."
      }
    ],
    "locEyebrow": "Social media marketing in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why social media marketing matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} customers check social media before they visit, book or buy. An active, professional profile with recent posts and reviews builds trust; an abandoned one quietly sends them elsewhere.",
      "We create content that feels local: your team, your projects and your {{ v.city }} customers. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. local events, trends or a {{ v.city }} client's social growth.]"
    ],
    "areaPrefix": "social-media-marketing",
    "typesEyebrow": "Our social media marketing services",
    "typesTitle": "Social media marketing services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Social media management in {{ v.city }}",
        "body": "Strategy, scheduling, profile optimization and community management across your platforms.",
        "href": "/services/social-media-marketing/management",
        "cta": "Explore social media management →"
      },
      {
        "n": "02",
        "title": "Content creation: reels & video in {{ v.city }}",
        "body": "Post designs, carousels, reels, TikToks and YouTube Shorts made for each platform.",
        "href": "/services/social-media-marketing/content-creation",
        "cta": "Explore content creation: reels & video →"
      },
      {
        "n": "03",
        "title": "Instagram & Facebook marketing in {{ v.city }}",
        "body": "Visual content, stories and reels that build a local following."
      },
      {
        "n": "04",
        "title": "LinkedIn marketing in {{ v.city }}",
        "body": "Thought leadership and company content for B2B brands and professionals."
      },
      {
        "n": "05",
        "title": "TikTok & YouTube Shorts in {{ v.city }}",
        "body": "Short-form video that reaches new audiences fast."
      }
    ],
    "incTitle": "Everything in our social media marketing service",
    "procTitle": "Our social media marketing process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "Review your profiles, content and competitors."
      },
      {
        "n": "02",
        "title": "Strategy",
        "body": "Content pillars, calendar and creative direction."
      },
      {
        "n": "03",
        "title": "Create & publish",
        "body": "Design, film, edit and schedule every month."
      },
      {
        "n": "04",
        "title": "Engage & report",
        "body": "Manage your community and report on results."
      }
    ],
    "chkTitle": "Is it time to invest in social media marketing?",
    "chkCta": "Get a free social media marketing audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for social media marketing",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Content that sells",
        "body": "Every post has a purpose: awareness, trust or enquiries."
      },
      {
        "title": "We create, not just schedule",
        "body": "Design, filming and editing are included, so you don't need another agency."
      },
      {
        "title": "Connected to your ads",
        "body": "Our performance marketing team turns your best posts into ads that drive leads."
      }
    ],
    "csMetric": "+240%",
    "csTitle": "Local engagement growth for Cedar & Salt Bistro",
    "csQuote": "Consistent reels and behind-the-scenes posts kept our brand top of mind and filled weekend tables without discount promos.",
    "priceLabel": "Social media marketing starts at",
    "priceAmount": "$1,400",
    "priceUnit": "per month",
    "priceFactors": [
      "Number of platforms",
      "Posts and videos per month",
      "Filming and editing needs",
      "Community management hours"
    ],
    "related": [
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/seo",
        "tag": "Search engine optimization",
        "title": "SEO services that bring Canadian businesses more customers",
        "cta": "Explore seo →"
      },
      {
        "href": "/services/social-media-marketing/content-creation",
        "tag": "Social content creation: posts, reels & video",
        "title": "Scroll-stopping posts, reels and short videos for your brand",
        "cta": "Explore content creation →"
      }
    ],
    "faqTitle": "Social media marketing in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Can you film content at our {{ v.city }} location?",
        "a": "[Adjust: yes, we offer on-site shoots in and around {{ v.city }}.]"
      },
      {
        "q": "How much does social media management cost in {{ v.city }}?",
        "a": "Plans typically range from $5,000 to $25,000 CAD per month. Ours start at $1,400."
      },
      {
        "q": "Can you help us reach more people in {{ v.city }}?",
        "a": "Yes, with local hashtags, location tags, collaborations and targeted ads."
      },
      {
        "q": "What is SMO?",
        "a": "Social media optimization (SMO) is improving and growing your presence on social platforms through strategy, content, profile optimization and engagement."
      },
      {
        "q": "Which social platforms should my business be on?",
        "a": "The ones your customers use. For most local businesses that's Instagram and Facebook; for B2B it's LinkedIn; for younger audiences, TikTok and Shorts."
      },
      {
        "q": "Do you create the content?",
        "a": "Yes: designs, carousels, reels and short videos. We can film on site or edit footage you provide."
      },
      {
        "q": "How often will you post?",
        "a": "Typically [N] to [N] posts a week per platform, depending on your plan."
      },
      {
        "q": "Is there a contract?",
        "a": "Month to month, with a [N]-month recommended minimum to see results. [Adjust to your terms.]"
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free social media marketing audit, or book a 15-minute call with our team. No hard sell."
  },
  "social-media-marketing/management": {
    "slug": "social-media-marketing/management",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Social Media Management in {{ v.city }} | XYZ Studio",
      "description": "We plan, publish and manage your social media, reply to comments and DMs, and report monthly. Instagram, Facebook, LinkedIn, TikTok and YouTube.",
      "path": "/services/social-media-marketing/management",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceSocialManagement.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/social-media-marketing",
        "label": "Social media marketing"
      }
    ],
    "bcCurrent": "Social media management",
    "eyebrow": "Social media management",
    "h1": "Social media management in {{ v.city }}",
    "heroIntro": "XYZ Studio manages your social media from start to finish: strategy, content calendar, publishing, profile optimization, community management and monthly reporting on Instagram, Facebook, LinkedIn, TikTok and YouTube Shorts. Plans start at $1,200 per month. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,200",
        "label": "Starting per month"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free social media management plan",
    "formTitle": "How many platforms do you want us to manage?",
    "opts": [
      "1 platform",
      "2 platforms",
      "3–4 platforms",
      "Not sure"
    ],
    "incl": [
      {
        "title": "Content calendar",
        "body": "A monthly plan of posts, themes and campaigns you approve in advance.",
        "get": "No more last-minute posting."
      },
      {
        "title": "Publishing",
        "body": "Scheduled at the best times for each platform and audience.",
        "get": "Consistent presence every week."
      },
      {
        "title": "Profile optimization",
        "body": "Bios, links, highlights and business info tuned for conversions.",
        "get": "Profiles that turn visitors into leads."
      },
      {
        "title": "Community management",
        "body": "Replies to comments and DMs in your brand voice.",
        "get": "Faster responses and more trust."
      },
      {
        "title": "Hashtag & local strategy",
        "body": "Location tags, hashtags and collaborations to grow your reach.",
        "get": "More of the right followers."
      },
      {
        "title": "Monthly reporting",
        "body": "Reach, engagement, growth and enquiries, explained simply.",
        "get": "Clear results every month."
      }
    ],
    "quiz": [
      "Do you have a monthly content calendar?",
      "Do you reply to comments and DMs within a day?",
      "Are your profiles fully filled out with links and contact info?"
    ],
    "serviceShortName": "social media management",
    "ovTitle": "What is social media management?",
    "ovParas": [
      "Social media management is the ongoing work of planning, publishing and monitoring your business's social media accounts, including responding to your audience and measuring results.",
      "Ideal for {{ v.city }} businesses that know social matters but don't have time to do it well."
    ],
    "tableTitle": "Social media management at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Social media management"
      },
      {
        "label": "Platforms",
        "value": "Instagram, Facebook, LinkedIn, TikTok, YouTube"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }}"
      },
      {
        "label": "Starting price",
        "value": "$1,200 CAD/month"
      },
      {
        "label": "Approval",
        "value": "Monthly calendar review"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for social media management",
    "painCards": [
      {
        "title": "Social is always last on the list",
        "body": "Running the business comes first, so posting slips."
      },
      {
        "title": "Messages go unanswered",
        "body": "Comments and DMs sit for days, and leads go cold."
      },
      {
        "title": "No clear direction",
        "body": "Random posts without a plan or a goal."
      }
    ],
    "locEyebrow": "Social media management in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why social media management matters for {{ v.city }} businesses",
    "locParas": [
      "Customers in {{ v.city }} often message businesses on Instagram or Facebook before they call. Slow replies and stale profiles lose those leads.",
      "We keep your accounts active and responsive with content that reflects your {{ v.city }} business. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}.]"
    ],
    "areaPrefix": "social-media-management",
    "typesEyebrow": "Our social media management services",
    "typesTitle": "Social media management services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Instagram management in {{ v.city }}",
        "body": "Feed, stories, reels and DMs."
      },
      {
        "n": "02",
        "title": "Facebook management in {{ v.city }}",
        "body": "Page posts, events, reviews and Messenger."
      },
      {
        "n": "03",
        "title": "LinkedIn management in {{ v.city }}",
        "body": "Company page and founder profiles."
      },
      {
        "n": "04",
        "title": "TikTok management in {{ v.city }}",
        "body": "Trends, short videos and comments."
      },
      {
        "n": "05",
        "title": "YouTube Shorts in {{ v.city }}",
        "body": "Repurposed short-form video for search and discovery."
      }
    ],
    "incTitle": "Everything in our social media management service",
    "procTitle": "Our social media management process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Onboard",
        "body": "Access, brand voice and goals."
      },
      {
        "n": "02",
        "title": "Plan",
        "body": "Monthly calendar for your approval."
      },
      {
        "n": "03",
        "title": "Publish & engage",
        "body": "Posting and community management."
      },
      {
        "n": "04",
        "title": "Report",
        "body": "Monthly results and next month's plan."
      }
    ],
    "chkTitle": "Is it time to invest in social media management?",
    "chkCta": "Get a free social media management audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for social media management",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Your voice, not ours",
        "body": "We learn how you talk to customers and keep it consistent."
      },
      {
        "title": "Leads passed on fast",
        "body": "Enquiries from DMs are flagged to you right away."
      },
      {
        "title": "Transparent reporting",
        "body": "Simple monthly reports tied to business goals."
      }
    ],
    "csMetric": "+175%",
    "csTitle": "More qualified Instagram DM leads for Aura Wellness",
    "csQuote": "Having a dedicated team handle daily posts, stories, and DMs freed up 10 hours a week and kept our booking calendar full.",
    "priceLabel": "Social media management starts at",
    "priceAmount": "$1,200",
    "priceUnit": "per month",
    "priceFactors": [
      "Number of platforms",
      "Posts per week",
      "Community management hours",
      "Content creation needs"
    ],
    "related": [
      {
        "href": "/services/social-media-marketing/content-creation",
        "tag": "Social content creation: posts, reels & video",
        "title": "Scroll-stopping posts, reels and short videos for your brand",
        "cta": "Explore content creation →"
      },
      {
        "href": "/services/social-media-marketing",
        "tag": "Social media optimization & marketing (SMO)",
        "title": "Social media marketing that builds your brand and brings in customers",
        "cta": "Explore social media marketing →"
      },
      {
        "href": "/services/performance-marketing/meta-ads",
        "tag": "Meta Ads management",
        "title": "Facebook and Instagram ads that build demand and capture leads",
        "cta": "Explore meta ads →"
      }
    ],
    "faqTitle": "Social media management in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you manage social media for {{ v.city }} small businesses?",
        "a": "Yes, from solo owners to multi-location brands."
      },
      {
        "q": "How much is social media management in {{ v.city }}?",
        "a": "Plans start at $1,200 per month."
      },
      {
        "q": "Can you cover local {{ v.city }} events?",
        "a": "[Adjust: yes, we can attend and capture local events.]"
      },
      {
        "q": "What does social media management include?",
        "a": "Strategy, calendar, publishing, profile optimization, community management and reporting."
      },
      {
        "q": "Do I approve posts before they go live?",
        "a": "Yes. You review the monthly calendar and can request changes."
      },
      {
        "q": "Do you respond to messages?",
        "a": "Yes, within agreed hours, and we pass leads and complaints to you right away."
      },
      {
        "q": "Do you need access to my accounts?",
        "a": "We use business tools like Meta Business Suite, so you never share passwords."
      },
      {
        "q": "Can I start with one platform?",
        "a": "Absolutely. Many clients start with Instagram or LinkedIn and expand later."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free social media management audit, or book a 15-minute call with our team. No hard sell."
  },
  "social-media-marketing/content-creation": {
    "slug": "social-media-marketing/content-creation",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Reels, Short Video & Social Content Creation | XYZ Studio",
      "description": "Scroll-stopping reels, TikToks, YouTube Shorts and post designs, scripted, filmed and edited for your brand. Content packages from $1,600/mo.",
      "path": "/services/social-media-marketing/content-creation",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceContent.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/social-media-marketing",
        "label": "Social media marketing"
      }
    ],
    "bcCurrent": "Content creation",
    "eyebrow": "Social content creation: posts, reels & video",
    "h1": "Social media content creation in {{ v.city }}: reels, posts and video",
    "heroIntro": "XYZ Studio creates social media content for Canadian businesses: branded post designs, carousels, reels, TikToks and YouTube Shorts. We plan, film, edit and caption content built for each platform, so you always have something worth posting. Content packages start at $1,600 per month. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,600",
        "label": "Starting per month"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free content creation plan",
    "formTitle": "What content do you need most?",
    "opts": [
      "Reels & short videos",
      "Post designs & carousels",
      "Both",
      "Not sure"
    ],
    "incl": [
      {
        "title": "Creative direction",
        "body": "Content pillars, hooks and visual style matched to your brand.",
        "get": "A recognizable look across every post."
      },
      {
        "title": "Post & carousel design",
        "body": "On-brand graphics, carousels and story templates.",
        "get": "Polished posts every week."
      },
      {
        "title": "Reels & short-form video",
        "body": "Scripting, filming, editing, captions and music for Reels, TikTok and Shorts.",
        "get": "Videos built to reach new audiences."
      },
      {
        "title": "On-site shoots",
        "body": "Photo and video shoots at your business, with your team and customers.",
        "get": "Authentic content people trust."
      },
      {
        "title": "Captions & copy",
        "body": "Hooks, captions and calls to action written for each platform.",
        "get": "Content that drives action."
      },
      {
        "title": "Content library",
        "body": "Organized raw and edited assets you can reuse anywhere.",
        "get": "Your content, ready when you need it."
      }
    ],
    "quiz": [
      "Do you post at least one reel or short video a week?",
      "Does your content have a consistent look?",
      "Do your videos have captions and a hook in the first 2 seconds?"
    ],
    "serviceShortName": "content creation",
    "ovTitle": "What is social media content creation?",
    "ovParas": [
      "Social media content creation is producing the posts, graphics, reels and short-form videos your business publishes on social platforms, from idea and script to filming, editing and captions.",
      "Great for {{ v.city }} restaurants, salons, gyms, real estate, trades, retail and personal brands that want to show, not just tell."
    ],
    "tableTitle": "Content creation at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Social media content creation"
      },
      {
        "label": "Formats",
        "value": "Reels, TikToks, Shorts, posts, carousels"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }}"
      },
      {
        "label": "Starting price",
        "value": "$1,600 CAD/month"
      },
      {
        "label": "Turnaround",
        "value": "3 business days"
      },
      {
        "label": "Ownership",
        "value": "You own all content"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for content creation",
    "painCards": [
      {
        "title": "Your content looks homemade",
        "body": "Inconsistent visuals make your brand look smaller than it is."
      },
      {
        "title": "Video feels overwhelming",
        "body": "You know reels work, but filming and editing takes forever."
      },
      {
        "title": "Nothing goes beyond your followers",
        "body": "Posts reach the same few people every time."
      }
    ],
    "locEyebrow": "Content creation in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why content creation matters for {{ v.city }} businesses",
    "locParas": [
      "Short-form video is now one of the main ways {{ v.city }} customers discover local businesses. Authentic content showing your team and your work builds trust faster than stock images.",
      "We film and edit content that captures your {{ v.city }} business. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. local locations you shoot at or a {{ v.city }} client's video results.]"
    ],
    "areaPrefix": "social-media-content-creation",
    "typesEyebrow": "Our content creation services",
    "typesTitle": "Content creation services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Reels & TikToks in {{ v.city }}",
        "body": "Short, punchy videos built around hooks and trends."
      },
      {
        "n": "02",
        "title": "YouTube Shorts in {{ v.city }}",
        "body": "Searchable short videos that keep working for months."
      },
      {
        "n": "03",
        "title": "Carousels & graphics in {{ v.city }}",
        "body": "Educational and promotional designs that get saved and shared."
      },
      {
        "n": "04",
        "title": "Behind-the-scenes content in {{ v.city }}",
        "body": "Team, process and customer stories."
      },
      {
        "n": "05",
        "title": "UGC-style ads in {{ v.city }}",
        "body": "Authentic, creator-style videos for paid campaigns."
      }
    ],
    "incTitle": "Everything in our content creation service",
    "procTitle": "Our content creation process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Plan",
        "body": "Ideas, scripts and shot list."
      },
      {
        "n": "02",
        "title": "Shoot",
        "body": "Filming on site or editing your footage."
      },
      {
        "n": "03",
        "title": "Edit",
        "body": "Cuts, captions, music and branding."
      },
      {
        "n": "04",
        "title": "Deliver",
        "body": "Platform-ready content, scheduled or handed over."
      }
    ],
    "chkTitle": "Is it time to invest in content creation?",
    "chkCta": "Get a free content creation audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for content creation",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Hooks that work",
        "body": "We plan the first 2 seconds of every video."
      },
      {
        "title": "Platform-native",
        "body": "Each format is made for where it will be posted."
      },
      {
        "title": "Fast turnaround",
        "body": "Edited content delivered in 3 business days."
      }
    ],
    "csMetric": "45k+",
    "csTitle": "Monthly organic reel views for Harbour Dental Clinic",
    "csQuote": "Filming authentic short-form clips in our clinic built instant trust with new patients before they ever walked in.",
    "priceLabel": "Content creation starts at",
    "priceAmount": "$1,600",
    "priceUnit": "per month",
    "priceFactors": [
      "Number of videos and designs",
      "On-site filming days",
      "Editing complexity",
      "Platforms and formats"
    ],
    "related": [
      {
        "href": "/services/social-media-marketing/management",
        "tag": "Social media management",
        "title": "Social media management that keeps you consistent and growing",
        "cta": "Explore social media management →"
      },
      {
        "href": "/services/social-media-marketing",
        "tag": "Social media optimization & marketing (SMO)",
        "title": "Social media marketing that builds your brand and brings in customers",
        "cta": "Explore social media marketing →"
      },
      {
        "href": "/services/performance-marketing/tiktok-ads",
        "tag": "TikTok Ads management",
        "title": "TikTok Ads that reach new customers with short-form video",
        "cta": "Explore tiktok ads →"
      }
    ],
    "faqTitle": "Content creation in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you film in {{ v.city }}?",
        "a": "[Adjust: yes, on-site shoots in and around {{ v.city }}.]"
      },
      {
        "q": "How much does video content cost in {{ v.city }}?",
        "a": "Packages start at $1,600 per month."
      },
      {
        "q": "Can you feature our {{ v.city }} customers?",
        "a": "Yes, with their permission. Customer stories perform very well."
      },
      {
        "q": "Can you edit videos we film ourselves?",
        "a": "Yes. Send us raw clips and we'll turn them into polished reels and shorts."
      },
      {
        "q": "How many videos do I need per month?",
        "a": "Most businesses see results with 6–10 short videos a month, plus supporting posts."
      },
      {
        "q": "Do you use trending audio?",
        "a": "Yes, where licensing allows for business accounts."
      },
      {
        "q": "Who owns the content?",
        "a": "You do. Everything we create for you is yours to use."
      },
      {
        "q": "Can the content be used in ads?",
        "a": "Yes, and our ads team can turn your best performers into campaigns."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free content creation audit, or book a 15-minute call with our team. No hard sell."
  },
  "performance-marketing": {
    "slug": "performance-marketing",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Performance Marketing & Paid Ads {{ v.city }} | XYZ Studio",
      "description": "Paid ads built around leads and sales, not clicks. Campaigns, creative, landing pages and tracking on Google, Meta, LinkedIn and TikTok.",
      "path": "/services/performance-marketing",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServicePerformance.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      }
    ],
    "bcCurrent": "Performance marketing",
    "eyebrow": "Performance marketing & paid ads",
    "h1": "Performance marketing in {{ v.city }}: Google, Meta, LinkedIn and TikTok ads",
    "heroIntro": "XYZ Studio runs performance marketing campaigns on Google Ads, Meta (Facebook and Instagram), LinkedIn and TikTok for Canadian businesses. We plan, build and optimize campaigns around leads and sales, not clicks, with landing pages and tracking that show exactly what every dollar returns. Management starts at $1,500 per month. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,500",
        "label": "Starting per month + ad spend"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free performance marketing plan",
    "formTitle": "Where do you want to advertise?",
    "opts": [
      "Google Ads",
      "Facebook & Instagram",
      "LinkedIn",
      "TikTok"
    ],
    "incl": [
      {
        "title": "Strategy & channel mix",
        "body": "We pick the right platforms, audiences and budget split for your goals.",
        "get": "A clear plan for every dollar."
      },
      {
        "title": "Campaign setup",
        "body": "Account structure, keywords, audiences, ads and bidding built properly.",
        "get": "Campaigns that start strong."
      },
      {
        "title": "Ad creative & copy",
        "body": "Search ads, image ads and short video ads written and designed to convert.",
        "get": "Ads people actually click."
      },
      {
        "title": "Landing pages",
        "body": "Focused pages matched to each campaign and offer.",
        "get": "More leads from the same clicks."
      },
      {
        "title": "Conversion tracking",
        "body": "Calls, forms, bookings and sales tracked with GA4, pixels and offline imports.",
        "get": "Real cost per lead and ROAS."
      },
      {
        "title": "Ongoing optimization",
        "body": "Weekly bid, budget, keyword and creative improvements.",
        "get": "Better results month after month."
      }
    ],
    "quiz": [
      "Do you know your cost per lead from ads?",
      "Do your ads send people to a dedicated landing page?",
      "Are calls and form fills tracked as conversions?"
    ],
    "serviceShortName": "performance marketing",
    "ovTitle": "What is performance marketing?",
    "ovParas": [
      "Performance marketing is paid advertising focused on measurable results such as leads, calls, bookings and sales. Campaigns run on platforms like Google Ads, Meta (Facebook and Instagram), LinkedIn and TikTok, and are optimized continuously based on what each dollar returns.",
      "Performance marketing suits {{ v.city }} businesses ready to grow faster than SEO alone allows: home services, clinics, real estate, e-commerce, B2B services and new product launches."
    ],
    "tableTitle": "Performance marketing at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Performance marketing"
      },
      {
        "label": "Platforms",
        "value": "Google, Meta, LinkedIn, TikTok"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Management from",
        "value": "$1,500 CAD/month"
      },
      {
        "label": "Ad spend",
        "value": "Paid directly to platforms"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for performance marketing",
    "painCards": [
      {
        "title": "Ads cost a lot and return little",
        "body": "You spend every month but can't say what it brings in."
      },
      {
        "title": "Clicks, but no calls",
        "body": "Traffic arrives and leaves without enquiring."
      },
      {
        "title": "You don't know which platform works",
        "body": "Google, Meta, LinkedIn, TikTok: where should your budget go?"
      }
    ],
    "locEyebrow": "Performance marketing in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why performance marketing matters for {{ v.city }} businesses",
    "locParas": [
      "Paid ads let {{ v.city }} businesses reach customers the moment they're searching or scrolling, but competitive local auctions mean poorly built campaigns burn budget fast.",
      "We target {{ v.city }} customers precisely by location, intent and audience, and track every lead back to the ad that drove it. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. local cost-per-click trends or a {{ v.city }} campaign result.]"
    ],
    "areaPrefix": "performance-marketing",
    "typesEyebrow": "Our performance marketing services",
    "typesTitle": "Performance marketing services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Google Ads in {{ v.city }}",
        "body": "Search, Maps, YouTube and Performance Max campaigns for high-intent customers.",
        "href": "/services/performance-marketing/google-ads",
        "cta": "Explore google ads →"
      },
      {
        "n": "02",
        "title": "Meta Ads (Facebook & Instagram) in {{ v.city }}",
        "body": "Image, video and lead-form ads that build demand and capture leads.",
        "href": "/services/performance-marketing/meta-ads",
        "cta": "Explore meta ads →"
      },
      {
        "n": "03",
        "title": "LinkedIn Ads in {{ v.city }}",
        "body": "B2B campaigns targeting decision-makers by job title, industry and company.",
        "href": "/services/performance-marketing/linkedin-ads",
        "cta": "Explore linkedin ads →"
      },
      {
        "n": "04",
        "title": "TikTok Ads in {{ v.city }}",
        "body": "Short-form video ads that reach new audiences at scale.",
        "href": "/services/performance-marketing/tiktok-ads",
        "cta": "Explore tiktok ads →"
      },
      {
        "n": "05",
        "title": "Landing pages & conversion in {{ v.city }}",
        "body": "Pages and tests that turn more ad clicks into enquiries.",
        "href": "/services/performance-marketing/landing-pages",
        "cta": "Explore landing pages & conversion →"
      }
    ],
    "incTitle": "Everything in our performance marketing service",
    "procTitle": "Our performance marketing process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit & plan",
        "body": "Review past campaigns and set targets."
      },
      {
        "n": "02",
        "title": "Build",
        "body": "Tracking, campaigns, creative and landing pages."
      },
      {
        "n": "03",
        "title": "Launch",
        "body": "Go live and learn fast."
      },
      {
        "n": "04",
        "title": "Optimize & scale",
        "body": "Cut waste, double down on winners."
      }
    ],
    "chkTitle": "Is it time to invest in performance marketing?",
    "chkCta": "Get a free performance marketing audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for performance marketing",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Leads, not clicks",
        "body": "We optimize for enquiries and sales, and report your real cost per lead."
      },
      {
        "title": "Creative included",
        "body": "Our content team makes the ad videos and images, so campaigns never run stale."
      },
      {
        "title": "Full-funnel",
        "body": "Ads, landing pages, tracking and follow-up working together."
      }
    ],
    "csMetric": "4.2×",
    "csTitle": "Average return on ad spend for Northern Brew Co.",
    "csQuote": "Connecting our ad campaigns directly to dedicated landing pages and call tracking turned paid ads into a predictable growth lever.",
    "priceLabel": "Performance marketing starts at",
    "priceAmount": "$1,500",
    "priceUnit": "per month + ad spend",
    "priceFactors": [
      "Number of platforms",
      "Monthly ad spend",
      "Creative and landing page needs",
      "Tracking complexity"
    ],
    "related": [
      {
        "href": "/services/social-media-marketing",
        "tag": "Social media optimization & marketing (SMO)",
        "title": "Social media marketing that builds your brand and brings in customers",
        "cta": "Explore social media marketing →"
      },
      {
        "href": "/services/seo",
        "tag": "Search engine optimization",
        "title": "SEO services that bring Canadian businesses more customers",
        "cta": "Explore seo →"
      },
      {
        "href": "/services/project-development",
        "tag": "Project development",
        "title": "Websites, mobile apps and software built to grow your business",
        "cta": "Explore project development →"
      }
    ],
    "faqTitle": "Performance marketing in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "How much do Google Ads cost in {{ v.city }}?",
        "a": "Costs per click vary by industry. We'll estimate your budget for {{ v.city }} before you start."
      },
      {
        "q": "Can you target specific areas of {{ v.city }}?",
        "a": "Yes, by postal code, radius or neighbourhood."
      },
      {
        "q": "Do you manage ads for {{ v.city }} small businesses?",
        "a": "Yes, with budgets that make sense for small and growing businesses."
      },
      {
        "q": "What is performance marketing?",
        "a": "Advertising where you pay for, and measure, specific results like leads, calls and sales."
      },
      {
        "q": "How much should I spend on ads?",
        "a": "It depends on your market and goals. We'll recommend a starting budget and scale what works."
      },
      {
        "q": "Is ad spend included in your fee?",
        "a": "No. Ad spend is paid directly to the platforms; our fee covers strategy and management."
      },
      {
        "q": "How fast will I see results?",
        "a": "Search ads can drive enquiries within days; social campaigns usually need 3–6 weeks to optimize."
      },
      {
        "q": "Do you lock me into a contract?",
        "a": "No. Month to month. [Adjust to your terms.]"
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free performance marketing audit, or book a 15-minute call with our team. No hard sell."
  },
  "performance-marketing/google-ads": {
    "slug": "performance-marketing/google-ads",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Google Ads Management in {{ v.city }} | XYZ Studio",
      "description": "Search, Performance Max, Local Services and YouTube ads that bring in ready-to-buy customers, with call and form tracking. Free account audit.",
      "path": "/services/performance-marketing/google-ads",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceGoogleAds.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/performance-marketing",
        "label": "Performance marketing"
      }
    ],
    "bcCurrent": "Google Ads",
    "eyebrow": "Google Ads management",
    "h1": "Google Ads management in {{ v.city }}",
    "heroIntro": "XYZ Studio manages Google Ads campaigns for Canadian businesses, including Search, Performance Max, Local Services, Display and YouTube ads. We build campaigns around high-intent keywords, write ads that get clicked and track every call and form. Management starts at $1,200 per month plus ad spend. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,200",
        "label": "Starting per month + ad spend"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free google ads plan",
    "formTitle": "What's your main goal with Google Ads?",
    "opts": [
      "More calls",
      "More form leads",
      "Online sales",
      "Not sure"
    ],
    "incl": [
      {
        "title": "Keyword research",
        "body": "High-intent searches your customers make, and negatives to cut waste.",
        "get": "Budget spent on the right searches."
      },
      {
        "title": "Search campaigns",
        "body": "Tightly themed ad groups and compelling ad copy.",
        "get": "Higher click-through and quality scores."
      },
      {
        "title": "Performance Max & YouTube",
        "body": "Reach across Search, Maps, YouTube and Display.",
        "get": "More reach from one campaign."
      },
      {
        "title": "Local Services Ads",
        "body": "Google-guaranteed ads for eligible service businesses.",
        "get": "Pay per lead, top-of-page placement."
      },
      {
        "title": "Conversion tracking",
        "body": "Calls, forms and sales tracked accurately.",
        "get": "True cost per lead."
      },
      {
        "title": "Weekly optimization",
        "body": "Bids, budgets, search terms and ad tests.",
        "get": "Lower costs over time."
      }
    ],
    "quiz": [
      "Do you review your search terms report regularly?",
      "Are calls from ads tracked as conversions?",
      "Do your ads point to a page made for that search?"
    ],
    "serviceShortName": "google ads",
    "ovTitle": "What is Google Ads?",
    "ovParas": [
      "Google Ads is Google's advertising platform. Your ads appear at the top of Google Search, on Google Maps, YouTube and partner sites when people search for or browse topics related to your business, and you pay when someone clicks or calls.",
      "Google Ads works for {{ v.city }} businesses whose customers search with intent: trades, clinics, legal, real estate and e-commerce."
    ],
    "tableTitle": "Google Ads at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Google Ads management"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Management from",
        "value": "$1,200 CAD/month"
      },
      {
        "label": "Ad spend",
        "value": "Paid directly to Google"
      },
      {
        "label": "Reporting",
        "value": "Monthly report + call"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for google ads",
    "painCards": [
      {
        "title": "Spending without results",
        "body": "Your Google budget disappears with few enquiries to show for it."
      },
      {
        "title": "Hard to manage",
        "body": "Google changes constantly, and campaigns need weekly attention."
      },
      {
        "title": "No tracking",
        "body": "You can't tell which ads, audiences or keywords bring in customers."
      }
    ],
    "locEyebrow": "Google Ads in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why google ads matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} businesses compete hard on Google. Well-structured campaigns win more customers for less; poorly managed ones waste budget fast.",
      "We target {{ v.city }} audiences precisely and track every lead. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a {{ v.city }} Google campaign result.]"
    ],
    "areaPrefix": "google-ads",
    "typesEyebrow": "Our google ads services",
    "typesTitle": "Google Ads services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Search ads in {{ v.city }}",
        "body": "Show up at the top when customers search."
      },
      {
        "n": "02",
        "title": "Performance Max in {{ v.city }}",
        "body": "Google's all-in-one campaign type."
      },
      {
        "n": "03",
        "title": "YouTube ads in {{ v.city }}",
        "body": "Video ads that build awareness and retarget."
      },
      {
        "n": "04",
        "title": "Local Services Ads in {{ v.city }}",
        "body": "Pay-per-lead ads for service businesses."
      },
      {
        "n": "05",
        "title": "Remarketing in {{ v.city }}",
        "body": "Bring back visitors who didn't enquire."
      }
    ],
    "incTitle": "Everything in our google ads service",
    "procTitle": "Our google ads process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "Review your account or plan a new one."
      },
      {
        "n": "02",
        "title": "Build",
        "body": "Tracking, campaigns and creative."
      },
      {
        "n": "03",
        "title": "Launch",
        "body": "Go live and gather data."
      },
      {
        "n": "04",
        "title": "Optimize",
        "body": "Weekly improvements and monthly reporting."
      }
    ],
    "chkTitle": "Is it time to invest in google ads?",
    "chkCta": "Get a free google ads audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for google ads",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Intent first",
        "body": "We focus budget on searches that lead to sales."
      },
      {
        "title": "Waste cut weekly",
        "body": "Negative keywords and search term reviews every week."
      },
      {
        "title": "Clear reporting",
        "body": "Cost per lead and ROI in plain English."
      }
    ],
    "csMetric": "-38%",
    "csTitle": "Lower cost per lead on Google Search campaigns",
    "csQuote": "Cutting wasted broad-match clicks and adding tight local ad groups doubled our qualified phone calls on the same monthly budget.",
    "priceLabel": "Google Ads starts at",
    "priceAmount": "$1,200",
    "priceUnit": "per month + ad spend",
    "priceFactors": [
      "Monthly ad spend",
      "Number of campaigns",
      "Creative needs",
      "Landing pages and tracking"
    ],
    "related": [
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/performance-marketing/landing-pages",
        "tag": "Landing pages & conversion optimization",
        "title": "Landing pages that turn clicks into calls",
        "cta": "Explore landing pages & conversion →"
      },
      {
        "href": "/services/social-media-marketing/content-creation",
        "tag": "Social content creation: posts, reels & video",
        "title": "Scroll-stopping posts, reels and short videos for your brand",
        "cta": "Explore content creation →"
      }
    ],
    "faqTitle": "Google Ads in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "How much does Google advertising cost in {{ v.city }}?",
        "a": "It depends on your industry and goals. We'll recommend a {{ v.city }} starting budget."
      },
      {
        "q": "Can you target only {{ v.city }} customers?",
        "a": "Yes, by location, radius and audience."
      },
      {
        "q": "Do you manage Google ads for {{ v.city }} small businesses?",
        "a": "Yes, for small and growing businesses across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "How much should I spend on Google Ads?",
        "a": "Enough to get meaningful data. We'll estimate a starting budget based on your keywords and market."
      },
      {
        "q": "Do you offer Local Services Ads?",
        "a": "Yes, for eligible service categories in Canada."
      },
      {
        "q": "How fast do Google Ads work?",
        "a": "Search ads can bring enquiries within days of launch."
      },
      {
        "q": "Do I own my Google Ads account?",
        "a": "Yes. The account and its data are always yours."
      },
      {
        "q": "Can you fix my existing campaigns?",
        "a": "Yes. We start with a free account audit."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free google ads audit, or book a 15-minute call with our team. No hard sell."
  },
  "performance-marketing/meta-ads": {
    "slug": "performance-marketing/meta-ads",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Facebook & Instagram Ads Management | XYZ Studio",
      "description": "Meta Ads with scroll-stopping creative, precise audiences and lead forms that build demand and capture leads for Canadian businesses.",
      "path": "/services/performance-marketing/meta-ads",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceMetaAds.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/performance-marketing",
        "label": "Performance marketing"
      }
    ],
    "bcCurrent": "Meta Ads",
    "eyebrow": "Meta Ads management",
    "h1": "Facebook and Instagram ads in {{ v.city }}",
    "heroIntro": "XYZ Studio manages Meta Ads campaigns on Facebook and Instagram for Canadian businesses. We combine scroll-stopping creative, precise audiences and lead forms or landing pages to grow awareness and bring in enquiries. Management starts at $1,200 per month plus ad spend. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,200",
        "label": "Starting per month + ad spend"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free meta ads plan",
    "formTitle": "What's your main goal with Meta Ads?",
    "opts": [
      "Leads",
      "Online sales",
      "Bookings",
      "Brand awareness"
    ],
    "incl": [
      {
        "title": "Audience strategy",
        "body": "Interests, lookalikes, retargeting and location targeting.",
        "get": "Ads shown to the right people."
      },
      {
        "title": "Creative production",
        "body": "Image, carousel and short video ads made by our content team.",
        "get": "Fresh creative that keeps performing."
      },
      {
        "title": "Lead form campaigns",
        "body": "Instant forms that capture leads without leaving the app.",
        "get": "More leads, less friction."
      },
      {
        "title": "Retargeting",
        "body": "Re-engage visitors and video viewers.",
        "get": "Warm audiences that convert."
      },
      {
        "title": "Pixel & Conversions API",
        "body": "Accurate tracking despite privacy changes.",
        "get": "Reliable data for optimization."
      },
      {
        "title": "Creative testing",
        "body": "Regular tests of hooks, formats and offers.",
        "get": "Ongoing performance gains."
      }
    ],
    "quiz": [
      "Do you refresh your ad creative at least monthly?",
      "Is the Meta pixel or Conversions API set up?",
      "Do you retarget people who visited your site?"
    ],
    "serviceShortName": "meta ads",
    "ovTitle": "What are Meta Ads?",
    "ovParas": [
      "Meta Ads are paid ads on Facebook, Instagram, Messenger and the Audience Network, managed in one place. They target people by location, interests, behaviour and lookalike audiences, using images, carousels, reels and video.",
      "Meta Ads suit {{ v.city }} restaurants, gyms, clinics, salons, real estate, events and e-commerce brands with visual offers."
    ],
    "tableTitle": "Meta Ads at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Meta Ads management"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Management from",
        "value": "$1,200 CAD/month"
      },
      {
        "label": "Ad spend",
        "value": "Paid directly to Facebook and Instagram"
      },
      {
        "label": "Reporting",
        "value": "Monthly report + call"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for meta ads",
    "painCards": [
      {
        "title": "Spending without results",
        "body": "Your Facebook and Instagram budget disappears with few enquiries to show for it."
      },
      {
        "title": "Hard to manage",
        "body": "Facebook and Instagram changes constantly, and campaigns need weekly attention."
      },
      {
        "title": "No tracking",
        "body": "You can't tell which ads, audiences or keywords bring in customers."
      }
    ],
    "locEyebrow": "Meta Ads in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why meta ads matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} businesses compete hard on Facebook and Instagram. Well-structured campaigns win more customers for less; poorly managed ones waste budget fast.",
      "We target {{ v.city }} audiences precisely and track every lead. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a {{ v.city }} Facebook and Instagram campaign result.]"
    ],
    "areaPrefix": "meta-ads",
    "typesEyebrow": "Our meta ads services",
    "typesTitle": "Meta Ads services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Lead generation ads in {{ v.city }}",
        "body": "Instant forms for quotes and bookings."
      },
      {
        "n": "02",
        "title": "Video & Reels ads in {{ v.city }}",
        "body": "Short-form video that stops the scroll."
      },
      {
        "n": "03",
        "title": "Carousel ads in {{ v.city }}",
        "body": "Showcase services, products or projects."
      },
      {
        "n": "04",
        "title": "Retargeting in {{ v.city }}",
        "body": "Win back interested visitors."
      },
      {
        "n": "05",
        "title": "E-commerce ads in {{ v.city }}",
        "body": "Catalog and dynamic product ads."
      }
    ],
    "incTitle": "Everything in our meta ads service",
    "procTitle": "Our meta ads process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "Review your account or plan a new one."
      },
      {
        "n": "02",
        "title": "Build",
        "body": "Tracking, campaigns and creative."
      },
      {
        "n": "03",
        "title": "Launch",
        "body": "Go live and gather data."
      },
      {
        "n": "04",
        "title": "Optimize",
        "body": "Weekly improvements and monthly reporting."
      }
    ],
    "chkTitle": "Is it time to invest in meta ads?",
    "chkCta": "Get a free meta ads audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for meta ads",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Creative is the targeting",
        "body": "Great ads find the right people. We make them in-house."
      },
      {
        "title": "Tracking you can trust",
        "body": "Pixel plus Conversions API set up properly."
      },
      {
        "title": "Leads followed up",
        "body": "We help you respond fast so leads don't go cold."
      }
    ],
    "csMetric": "3.8×",
    "csTitle": "Return on Meta Ads spend for a Canadian D2C brand",
    "csQuote": "Testing fresh UGC hooks every two weeks kept customer acquisition costs low while we scaled across Canada.",
    "priceLabel": "Meta Ads starts at",
    "priceAmount": "$1,200",
    "priceUnit": "per month + ad spend",
    "priceFactors": [
      "Monthly ad spend",
      "Number of campaigns",
      "Creative needs",
      "Landing pages and tracking"
    ],
    "related": [
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/performance-marketing/landing-pages",
        "tag": "Landing pages & conversion optimization",
        "title": "Landing pages that turn clicks into calls",
        "cta": "Explore landing pages & conversion →"
      },
      {
        "href": "/services/social-media-marketing/content-creation",
        "tag": "Social content creation: posts, reels & video",
        "title": "Scroll-stopping posts, reels and short videos for your brand",
        "cta": "Explore content creation →"
      }
    ],
    "faqTitle": "Meta Ads in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "How much does Facebook and Instagram advertising cost in {{ v.city }}?",
        "a": "It depends on your industry and goals. We'll recommend a {{ v.city }} starting budget."
      },
      {
        "q": "Can you target only {{ v.city }} customers?",
        "a": "Yes, by location, radius and audience."
      },
      {
        "q": "Do you manage Facebook and Instagram ads for {{ v.city }} small businesses?",
        "a": "Yes, for small and growing businesses across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Are Facebook ads still worth it?",
        "a": "For most local and e-commerce businesses, yes, especially with strong creative and good tracking."
      },
      {
        "q": "Do you make the ads?",
        "a": "Yes. Our content team designs images and edits video ads."
      },
      {
        "q": "Instagram or Facebook?",
        "a": "Usually both, through one Meta campaign, letting the algorithm find the best placements."
      },
      {
        "q": "What budget do I need?",
        "a": "We'll recommend a starting budget based on your goals and audience size."
      },
      {
        "q": "Can ads run from my page?",
        "a": "Yes, ads run from your Facebook page and Instagram account."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free meta ads audit, or book a 15-minute call with our team. No hard sell."
  },
  "performance-marketing/linkedin-ads": {
    "slug": "performance-marketing/linkedin-ads",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "LinkedIn Ads Management for B2B | XYZ Studio",
      "description": "Reach decision-makers by job title, industry and company with LinkedIn lead gen forms, thought-leadership ads and retargeting.",
      "path": "/services/performance-marketing/linkedin-ads",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceLinkedInAds.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/performance-marketing",
        "label": "Performance marketing"
      }
    ],
    "bcCurrent": "LinkedIn Ads",
    "eyebrow": "LinkedIn Ads management",
    "h1": "LinkedIn Ads in {{ v.city }}",
    "heroIntro": "XYZ Studio manages LinkedIn Ads for Canadian B2B companies. We target decision-makers by job title, industry, company size and seniority, and use lead gen forms, thought-leadership content and retargeting to fill your sales pipeline. Management starts at $1,500 per month plus ad spend. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,500",
        "label": "Starting per month + ad spend"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free linkedin ads plan",
    "formTitle": "Who are you trying to reach?",
    "opts": [
      "Business owners",
      "Managers & directors",
      "Specific industries",
      "Not sure"
    ],
    "incl": [
      {
        "title": "B2B audience targeting",
        "body": "Job titles, functions, seniority, industries and company lists.",
        "get": "Ads seen by the people who buy."
      },
      {
        "title": "Lead Gen Forms",
        "body": "Pre-filled forms that capture leads inside LinkedIn.",
        "get": "Higher conversion rates."
      },
      {
        "title": "Thought-leadership ads",
        "body": "Promoted posts, documents and video from your team.",
        "get": "Trust before the sales call."
      },
      {
        "title": "Account-based campaigns",
        "body": "Target named companies on your prospect list.",
        "get": "Focused pipeline building."
      },
      {
        "title": "Conversion tracking",
        "body": "Insight Tag and CRM integration.",
        "get": "Leads tracked to revenue."
      },
      {
        "title": "Optimization",
        "body": "Audience, bid and creative testing.",
        "get": "Lower cost per qualified lead."
      }
    ],
    "quiz": [
      "Do you know the job titles of your ideal buyers?",
      "Do you have a lead magnet like a guide or audit?",
      "Is the LinkedIn Insight Tag on your website?"
    ],
    "serviceShortName": "linkedin ads",
    "ovTitle": "What are LinkedIn Ads?",
    "ovParas": [
      "LinkedIn Ads are paid campaigns on LinkedIn that target professionals by job title, seniority, industry, company and skills. They're the most precise way to reach B2B decision-makers online.",
      "LinkedIn Ads suit {{ v.city }} B2B companies: software, professional services, consulting, manufacturing, recruitment and commercial real estate."
    ],
    "tableTitle": "LinkedIn Ads at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "LinkedIn Ads management"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Management from",
        "value": "$1,500 CAD/month"
      },
      {
        "label": "Ad spend",
        "value": "Paid directly to LinkedIn"
      },
      {
        "label": "Reporting",
        "value": "Monthly report + call"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for linkedin ads",
    "painCards": [
      {
        "title": "Spending without results",
        "body": "Your LinkedIn budget disappears with few enquiries to show for it."
      },
      {
        "title": "Hard to manage",
        "body": "LinkedIn changes constantly, and campaigns need weekly attention."
      },
      {
        "title": "No tracking",
        "body": "You can't tell which ads, audiences or keywords bring in customers."
      }
    ],
    "locEyebrow": "LinkedIn Ads in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why linkedin ads matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} businesses compete hard on LinkedIn. Well-structured campaigns win more customers for less; poorly managed ones waste budget fast.",
      "We target {{ v.city }} audiences precisely and track every lead. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a {{ v.city }} LinkedIn campaign result.]"
    ],
    "areaPrefix": "linkedin-ads",
    "typesEyebrow": "Our linkedin ads services",
    "typesTitle": "LinkedIn Ads services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Sponsored content in {{ v.city }}",
        "body": "Promoted posts in the feed."
      },
      {
        "n": "02",
        "title": "Lead Gen Forms in {{ v.city }}",
        "body": "Pre-filled lead capture."
      },
      {
        "n": "03",
        "title": "Document ads in {{ v.city }}",
        "body": "Gated guides and reports."
      },
      {
        "n": "04",
        "title": "Conversation ads in {{ v.city }}",
        "body": "Personalized messages in LinkedIn inbox."
      },
      {
        "n": "05",
        "title": "Retargeting in {{ v.city }}",
        "body": "Re-engage site visitors and video viewers."
      }
    ],
    "incTitle": "Everything in our linkedin ads service",
    "procTitle": "Our linkedin ads process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "Review your account or plan a new one."
      },
      {
        "n": "02",
        "title": "Build",
        "body": "Tracking, campaigns and creative."
      },
      {
        "n": "03",
        "title": "Launch",
        "body": "Go live and gather data."
      },
      {
        "n": "04",
        "title": "Optimize",
        "body": "Weekly improvements and monthly reporting."
      }
    ],
    "chkTitle": "Is it time to invest in linkedin ads?",
    "chkCta": "Get a free linkedin ads audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for linkedin ads",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "B2B specialists",
        "body": "Messaging built for long sales cycles."
      },
      {
        "title": "Pipeline-focused",
        "body": "We track leads to meetings and deals."
      },
      {
        "title": "Content included",
        "body": "Thought-leadership assets created for you."
      }
    ],
    "csMetric": "+130%",
    "csTitle": "Qualified B2B demo requests via LinkedIn Ads",
    "csQuote": "Targeting decision-makers by job title and company size put our team in front of real buyers instead of cold prospects.",
    "priceLabel": "LinkedIn Ads starts at",
    "priceAmount": "$1,500",
    "priceUnit": "per month + ad spend",
    "priceFactors": [
      "Monthly ad spend",
      "Number of campaigns",
      "Creative needs",
      "Landing pages and tracking"
    ],
    "related": [
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/performance-marketing/landing-pages",
        "tag": "Landing pages & conversion optimization",
        "title": "Landing pages that turn clicks into calls",
        "cta": "Explore landing pages & conversion →"
      },
      {
        "href": "/services/social-media-marketing/content-creation",
        "tag": "Social content creation: posts, reels & video",
        "title": "Scroll-stopping posts, reels and short videos for your brand",
        "cta": "Explore content creation →"
      }
    ],
    "faqTitle": "LinkedIn Ads in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "How much does LinkedIn advertising cost in {{ v.city }}?",
        "a": "It depends on your industry and goals. We'll recommend a {{ v.city }} starting budget."
      },
      {
        "q": "Can you target only {{ v.city }} customers?",
        "a": "Yes, by location, radius and audience."
      },
      {
        "q": "Do you manage LinkedIn ads for {{ v.city }} small businesses?",
        "a": "Yes, for small and growing businesses across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Is LinkedIn advertising expensive?",
        "a": "Clicks cost more than other platforms, but lead quality for B2B is often much higher."
      },
      {
        "q": "What works best on LinkedIn?",
        "a": "Lead gen forms with a useful offer, plus thought-leadership content."
      },
      {
        "q": "Can you target specific companies?",
        "a": "Yes, with account-based targeting using company lists."
      },
      {
        "q": "Do you write the content?",
        "a": "Yes, ad copy, documents and short videos."
      },
      {
        "q": "Can leads go into our CRM?",
        "a": "Yes, we can connect LinkedIn leads to most CRMs."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free linkedin ads audit, or book a 15-minute call with our team. No hard sell."
  },
  "performance-marketing/tiktok-ads": {
    "slug": "performance-marketing/tiktok-ads",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "TikTok Ads Management in Canada | XYZ Studio",
      "description": "Native-feeling TikTok video ads and Spark Ads that reach new customers and drive leads, sales or app installs. Creative included.",
      "path": "/services/performance-marketing/tiktok-ads",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceTikTokAds.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/performance-marketing",
        "label": "Performance marketing"
      }
    ],
    "bcCurrent": "TikTok Ads",
    "eyebrow": "TikTok Ads management",
    "h1": "TikTok Ads in {{ v.city }}",
    "heroIntro": "XYZ Studio manages TikTok Ads for Canadian businesses. We create native-feeling short videos, target the right audiences and optimize for leads, sales or app installs, with Spark Ads that boost your best organic content. Management starts at $1,200 per month plus ad spend. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,200",
        "label": "Starting per month + ad spend"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free tiktok ads plan",
    "formTitle": "What's your main goal with TikTok Ads?",
    "opts": [
      "Brand awareness",
      "Website traffic & leads",
      "Online sales",
      "App installs"
    ],
    "incl": [
      {
        "title": "TikTok-native creative",
        "body": "Short videos with strong hooks made to feel like real TikToks.",
        "get": "Ads people watch, not skip."
      },
      {
        "title": "Spark Ads",
        "body": "Boost your best organic or creator posts.",
        "get": "Social proof built into your ads."
      },
      {
        "title": "Audience targeting",
        "body": "Interests, behaviours, lookalikes and location.",
        "get": "Reach the right new customers."
      },
      {
        "title": "Creator partnerships",
        "body": "UGC-style content with creators. [Adjust if offered.]",
        "get": "Authentic content at scale."
      },
      {
        "title": "Pixel & events API",
        "body": "Accurate tracking for optimization.",
        "get": "Reliable results data."
      },
      {
        "title": "Creative testing",
        "body": "Rapid testing of hooks and formats.",
        "get": "Continuous performance gains."
      }
    ],
    "quiz": [
      "Do you have short vertical videos for ads?",
      "Is the TikTok pixel installed on your site?",
      "Do you test multiple hooks per ad?"
    ],
    "serviceShortName": "tiktok ads",
    "ovTitle": "What are TikTok Ads?",
    "ovParas": [
      "TikTok Ads are paid short-form videos that appear in users' For You feeds and other placements. They can drive awareness, website visits, leads, sales or app installs, and work best when they feel like native TikTok content.",
      "TikTok Ads suit {{ v.city }} restaurants, retail, beauty, fitness, e-commerce, events and consumer apps reaching new audiences."
    ],
    "tableTitle": "TikTok Ads at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "TikTok Ads management"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Management from",
        "value": "$1,200 CAD/month"
      },
      {
        "label": "Ad spend",
        "value": "Paid directly to TikTok"
      },
      {
        "label": "Reporting",
        "value": "Monthly report + call"
      },
      {
        "label": "Contract",
        "value": "Month to month"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for tiktok ads",
    "painCards": [
      {
        "title": "Spending without results",
        "body": "Your TikTok budget disappears with few enquiries to show for it."
      },
      {
        "title": "Hard to manage",
        "body": "TikTok changes constantly, and campaigns need weekly attention."
      },
      {
        "title": "No tracking",
        "body": "You can't tell which ads, audiences or keywords bring in customers."
      }
    ],
    "locEyebrow": "TikTok Ads in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why tiktok ads matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} businesses compete hard on TikTok. Well-structured campaigns win more customers for less; poorly managed ones waste budget fast.",
      "We target {{ v.city }} audiences precisely and track every lead. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a {{ v.city }} TikTok campaign result.]"
    ],
    "areaPrefix": "tiktok-ads",
    "typesEyebrow": "Our tiktok ads services",
    "typesTitle": "TikTok Ads services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "In-feed video ads in {{ v.city }}",
        "body": "Native ads in the For You feed."
      },
      {
        "n": "02",
        "title": "Spark Ads in {{ v.city }}",
        "body": "Boost organic posts."
      },
      {
        "n": "03",
        "title": "Lead generation ads in {{ v.city }}",
        "body": "Instant forms inside TikTok."
      },
      {
        "n": "04",
        "title": "Shopping ads in {{ v.city }}",
        "body": "Product ads for e-commerce."
      },
      {
        "n": "05",
        "title": "App install ads in {{ v.city }}",
        "body": "Drive downloads of your app."
      }
    ],
    "incTitle": "Everything in our tiktok ads service",
    "procTitle": "Our tiktok ads process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "Review your account or plan a new one."
      },
      {
        "n": "02",
        "title": "Build",
        "body": "Tracking, campaigns and creative."
      },
      {
        "n": "03",
        "title": "Launch",
        "body": "Go live and gather data."
      },
      {
        "n": "04",
        "title": "Optimize",
        "body": "Weekly improvements and monthly reporting."
      }
    ],
    "chkTitle": "Is it time to invest in tiktok ads?",
    "chkCta": "Get a free tiktok ads audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for tiktok ads",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "Native creative",
        "body": "Ads that look like TikToks, not TV commercials."
      },
      {
        "title": "Fast testing",
        "body": "Many hooks tested to find winners quickly."
      },
      {
        "title": "Connected to SMO",
        "body": "Organic and paid content working together."
      }
    ],
    "csMetric": "2.9×",
    "csTitle": "Lift in product discovery sales from TikTok Ads",
    "csQuote": "Native creator-style ad creatives outperformed polished studio commercials and brought in profitable first-time buyers.",
    "priceLabel": "TikTok Ads starts at",
    "priceAmount": "$1,200",
    "priceUnit": "per month + ad spend",
    "priceFactors": [
      "Monthly ad spend",
      "Number of campaigns",
      "Creative needs",
      "Landing pages and tracking"
    ],
    "related": [
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/performance-marketing/landing-pages",
        "tag": "Landing pages & conversion optimization",
        "title": "Landing pages that turn clicks into calls",
        "cta": "Explore landing pages & conversion →"
      },
      {
        "href": "/services/social-media-marketing/content-creation",
        "tag": "Social content creation: posts, reels & video",
        "title": "Scroll-stopping posts, reels and short videos for your brand",
        "cta": "Explore content creation →"
      }
    ],
    "faqTitle": "TikTok Ads in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "How much does TikTok advertising cost in {{ v.city }}?",
        "a": "It depends on your industry and goals. We'll recommend a {{ v.city }} starting budget."
      },
      {
        "q": "Can you target only {{ v.city }} customers?",
        "a": "Yes, by location, radius and audience."
      },
      {
        "q": "Do you manage TikTok ads for {{ v.city }} small businesses?",
        "a": "Yes, for small and growing businesses across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Is TikTok only for young audiences?",
        "a": "No. TikTok's audience in Canada spans many age groups, though it skews younger."
      },
      {
        "q": "Do I need to be on TikTok organically?",
        "a": "It helps, but ads can run without a big following."
      },
      {
        "q": "Do you make the videos?",
        "a": "Yes, our content team scripts, films and edits."
      },
      {
        "q": "What are Spark Ads?",
        "a": "Ads that boost existing organic posts, keeping likes and comments."
      },
      {
        "q": "What budget do I need?",
        "a": "We'll recommend a test budget to find winning creative first."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free tiktok ads audit, or book a 15-minute call with our team. No hard sell."
  },
  "performance-marketing/landing-pages": {
    "slug": "performance-marketing/landing-pages",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Landing Pages & Conversion Optimization | XYZ Studio",
      "description": "High-converting landing pages, conversion audits and A/B testing that turn more ad clicks and visitors into calls and enquiries.",
      "path": "/services/performance-marketing/landing-pages",
      "ogImage": "https://thexyzstudio.ca/assets/og/ServiceLanding.jpg"
    },
    "breadcrumbs": [
      {
        "href": "/",
        "label": "Home"
      },
      {
        "href": "/services",
        "label": "Services"
      },
      {
        "href": "/services/performance-marketing",
        "label": "Performance marketing"
      }
    ],
    "bcCurrent": "Landing pages & conversion",
    "eyebrow": "Landing pages & conversion optimization",
    "h1": "Landing pages in {{ v.city }} that turn clicks into calls",
    "heroIntro": "XYZ Studio designs high-converting landing pages and improves existing websites so more visitors become enquiries. We use conversion audits, clear offers, social proof and testing to get more leads from the traffic you already pay for. Landing pages start at $1,800. We work with businesses across {{ v.city }} and the rest of {{ v.prov }}, in person and remotely.",
    "heroStats": [
      {
        "value": "4.9★",
        "label": "Google rating"
      },
      {
        "value": "$1,800",
        "label": "Starting per page"
      },
      {
        "value": "No",
        "label": "long-term contracts"
      }
    ],
    "formKicker": "Free landing pages & conversion plan",
    "formTitle": "How many enquiries does your site bring in a month today?",
    "opts": [
      "Almost none",
      "1–10",
      "10–50",
      "50+ or not sure"
    ],
    "incl": [
      {
        "title": "Conversion audit",
        "body": "We review analytics, recordings and your pages to find where visitors drop off.",
        "get": "A prioritized list of fixes."
      },
      {
        "title": "Landing page design",
        "body": "Focused pages for each ad, offer or service, with one clear goal.",
        "get": "Pages built to convert, not just inform."
      },
      {
        "title": "Offer & copy",
        "body": "Headlines and calls to action that speak to what your customers actually want.",
        "get": "Messaging that makes people act."
      },
      {
        "title": "Proof & trust",
        "body": "Reviews, results, guarantees and logos placed where they matter most.",
        "get": "Fewer doubts, more enquiries."
      },
      {
        "title": "A/B testing",
        "body": "We test headlines, layouts and forms to find what works best.",
        "get": "Decisions backed by data."
      },
      {
        "title": "Tracking",
        "body": "Calls, forms and bookings tracked by page, ad and source.",
        "get": "Know your real cost per lead."
      }
    ],
    "quiz": [
      "Do your ads send people to a dedicated landing page?",
      "Is there one clear action on every page?",
      "Is your contact form 4 fields or fewer?"
    ],
    "serviceShortName": "landing pages & conversion",
    "ovTitle": "What is a landing page?",
    "ovParas": [
      "A landing page is a focused web page built for one goal, like a quote request, booking or call. Unlike a homepage, it removes distractions and speaks to one offer and one audience. Conversion rate optimization (CRO) is the ongoing work of testing and improving pages so more visitors take that action.",
      "Landing pages and CRO suit {{ v.city }} businesses running ads or getting steady traffic but too few enquiries: home services, clinics, legal and financial services, real estate and e-commerce."
    ],
    "tableTitle": "Landing pages & conversion at a glance",
    "tableRows": [
      {
        "label": "Service",
        "value": "Landing pages & conversion optimization"
      },
      {
        "label": "Area",
        "value": "{{ v.city }}, {{ v.prov }} and across Canada"
      },
      {
        "label": "Starting price",
        "value": "$1,800 CAD per page"
      },
      {
        "label": "Turnaround",
        "value": "3–6 weeks per page"
      },
      {
        "label": "Includes",
        "value": "Design, copy, tracking, testing"
      },
      {
        "label": "Contract",
        "value": "Per project or monthly"
      }
    ],
    "painTitle": "Why {{ v.city }} businesses come to us for landing pages & conversion",
    "painCards": [
      {
        "title": "Paying for clicks that don't convert",
        "body": "Ads send people to your homepage, and most leave without calling."
      },
      {
        "title": "Visitors don't know what to do next",
        "body": "No clear offer, no obvious button, no reason to act now."
      },
      {
        "title": "Forms that feel like work",
        "body": "Every extra field loses people before they hit submit."
      }
    ],
    "locEyebrow": "Landing pages & conversion in {{ v.city }}, {{ v.prov }}",
    "locTitle": "Why landing pages & conversion matters for {{ v.city }} businesses",
    "locParas": [
      "{{ v.city }} businesses spend a lot on Google Ads, Meta ads and SEO to win visitors, then send them to pages that weren't built to convert. Every visitor who leaves without calling is money spent with nothing to show for it.",
      "We build landing pages around how {{ v.city }} customers decide: local proof, clear pricing signals and an easy next step. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }}, e.g. a local campaign result or what {{ v.city }} customers respond to.]"
    ],
    "areaPrefix": "landing-pages",
    "typesEyebrow": "Our landing pages & conversion services",
    "typesTitle": "Landing pages & conversion services we offer in {{ v.city }}",
    "typesCards": [
      {
        "n": "01",
        "title": "Paid ads landing pages in {{ v.city }}",
        "body": "Pages matched to each Google or Meta ad campaign, so the message and offer line up perfectly."
      },
      {
        "n": "02",
        "title": "Service & offer pages in {{ v.city }}",
        "body": "High-converting pages for your most profitable services or seasonal promotions."
      },
      {
        "n": "03",
        "title": "Conversion audits in {{ v.city }}",
        "body": "Analytics, heatmaps and session recordings reviewed to find exactly where visitors drop off."
      },
      {
        "n": "04",
        "title": "A/B testing in {{ v.city }}",
        "body": "Structured tests of headlines, layouts, offers and forms to find what lifts enquiries."
      },
      {
        "n": "05",
        "title": "Form & booking optimization in {{ v.city }}",
        "body": "Shorter forms, multi-step flows and online booking that remove friction."
      }
    ],
    "incTitle": "Everything in our landing pages & conversion service",
    "procTitle": "Our landing pages & conversion process for {{ v.city }} businesses",
    "procSteps": [
      {
        "n": "01",
        "title": "Audit",
        "body": "Find where and why visitors are dropping off."
      },
      {
        "n": "02",
        "title": "Design",
        "body": "Focused landing pages with a clear offer and proof."
      },
      {
        "n": "03",
        "title": "Launch",
        "body": "Go live with full call and form tracking."
      },
      {
        "n": "04",
        "title": "Test & improve",
        "body": "Ongoing tests to keep lifting your conversion rate."
      }
    ],
    "chkTitle": "Is it time to invest in landing pages & conversion?",
    "chkCta": "Get a free landing pages & conversion audit →",
    "whyTitle": "Why {{ v.city }} businesses choose XYZ Studio for landing pages & conversion",
    "whySub": "We're a hands-on team based in BC, working with businesses in {{ v.city }} and across Canada. Here's what you can expect when you work with us.",
    "whyCards": [
      {
        "title": "One goal per page",
        "body": "Every page has one clear action, backed by the right proof at the right moment."
      },
      {
        "title": "Tracked to the lead",
        "body": "We connect pages to calls, forms and ads so you see your real cost per lead."
      },
      {
        "title": "Always testing",
        "body": "We keep improving after launch, so results compound instead of stalling."
      }
    ],
    "csMetric": "+64%",
    "csTitle": "Higher conversion rate on ad-specific landing pages",
    "csQuote": "Sending paid traffic to dedicated offer pages with clear proof and pricing cut our cost per lead almost in half.",
    "priceLabel": "Landing pages & conversion starts at",
    "priceAmount": "$1,800",
    "priceUnit": "per page",
    "priceFactors": [
      "Number of pages and variations",
      "Copywriting and design depth",
      "Testing and ongoing optimization",
      "Integrations (CRM, booking, ads)"
    ],
    "related": [
      {
        "href": "/services/performance-marketing",
        "tag": "Performance marketing & paid ads",
        "title": "Performance marketing that turns ad spend into customers",
        "cta": "Explore performance marketing →"
      },
      {
        "href": "/services/performance-marketing/google-ads",
        "tag": "Google Ads management",
        "title": "Google Ads management that brings in ready-to-buy customers",
        "cta": "Explore google ads →"
      },
      {
        "href": "/services/performance-marketing/meta-ads",
        "tag": "Meta Ads management",
        "title": "Facebook and Instagram ads that build demand and capture leads",
        "cta": "Explore meta ads →"
      }
    ],
    "faqTitle": "Landing pages & conversion in {{ v.city }}: frequently asked questions",
    "faqs": [
      {
        "q": "Do you build landing pages for {{ v.city }} Google Ads campaigns?",
        "a": "Yes. We build pages matched to your campaigns and can work alongside your ads team. [Adjust if you manage ads.]"
      },
      {
        "q": "What conversion rate should a {{ v.city }} service business expect?",
        "a": "It varies by industry and traffic. We benchmark yours first and set realistic targets."
      },
      {
        "q": "Can you improve my existing {{ v.city }} website instead?",
        "a": "Yes. A conversion audit and targeted fixes often lift enquiries before any redesign."
      },
      {
        "q": "What is a landing page?",
        "a": "A focused page built for one goal, like a quote request or booking, usually for an ad or campaign."
      },
      {
        "q": "What's a good conversion rate?",
        "a": "It varies by industry and traffic source. We'll benchmark yours and set realistic targets."
      },
      {
        "q": "Can you improve my existing site instead?",
        "a": "Yes. Many clients start with a conversion audit and fixes before a full redesign."
      },
      {
        "q": "Do you run Google Ads too?",
        "a": "[Adjust: we build and optimize the pages, and can work alongside your ads team.]"
      },
      {
        "q": "How soon will I see results?",
        "a": "Conversion fixes can lift enquiries within weeks, as soon as they go live."
      }
    ],
    "authorText": "Written by [Name], [Role] at XYZ Studio · Reviewed by Gautam [LAST NAME] · Last updated [DATE]",
    "ctaTitle": "Ready to get started?",
    "ctaBody": "Get a free landing pages & conversion audit, or book a 15-minute call with our team. No hard sell."
  }
};

export interface AreaServiceMatch {
  serviceSlug: string;
  areaSlug: string;
  areaName: string;
  prov: ProvinceCode;
  fullSlug: string;
}

const ALL_SEO_LOCATIONS: { slug: string; name: string; prov: ProvinceCode }[] = (() => {
  const seen = new Set<string>();
  const list: { slug: string; name: string; prov: ProvinceCode }[] = [];

  for (const city of TARGET_CITIES) {
    if (!seen.has(city.slug)) {
      seen.add(city.slug);
      list.push({ slug: city.slug, name: city.city, prov: city.prov });
    }
  }

  for (const area of VANCOUVER_NEIGHBOURHOODS) {
    if (!seen.has(area.slug)) {
      seen.add(area.slug);
      list.push({ slug: area.slug, name: area.name, prov: "BC" });
    }
  }

  return list;
})();

export function getAllAreaServiceParams(): AreaServiceMatch[] {
  const result: AreaServiceMatch[] = [];
  for (const svc of Object.values(SERVICES_DATA)) {
    for (const loc of ALL_SEO_LOCATIONS) {
      const fullSlug = `${svc.areaPrefix}-${loc.slug}`;
      result.push({
        serviceSlug: svc.slug,
        areaSlug: loc.slug,
        areaName: loc.name,
        prov: loc.prov,
        fullSlug,
      });
    }
  }
  return result;
}

export function findAreaServiceBySlug(fullSlug: string): AreaServiceMatch | undefined {
  return getAllAreaServiceParams().find((item) => item.fullSlug === fullSlug);
}
