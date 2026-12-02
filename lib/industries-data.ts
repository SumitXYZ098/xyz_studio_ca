export interface IndustryNiche {
  href: string;
  nicheSlug: string;
  label: string;
}

export interface IndustryData {
  slug: string;
  city: string;
  prov: string;
  seo: {
    title: string;
    description: string;
    path: string;
    ogImage?: string;
  };
  bcCurrent: string;
  eyebrow: string;
  h1: string;
  heroIntro: string;
  heroTags: string[];
  formKicker: string;
  formTitle: string;
  opts?: string[];
  quiz: string[];
  indName?: string;
  chTitle: string;
  chCards: { title: string; body: string }[];
  searchSubTitle: string;
  searchSubDesc: string;
  searchQueries: string[];
  aiPrompt: string;
  planTitle: string;
  planParas: string[];
  planCards: {
    accentCard: boolean;
    eyebrow: string;
    title: string;
    points: string[];
    href: string;
    cta: string;
  }[];
  ftEyebrow: string;
  ftTitle: string;
  ftCards: { n: string; title: string; body: string }[];
  csLabel: string;
  csMetric: string;
  csTitle: string;
  csQuote: string;
  chkTitle: string;
  niches: IndustryNiche[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  otherIndustries: { href: string; label: string }[];
  ctaTitle: string;
  ctaBody: string;
}

export const INDUSTRIES_DATA: Record<string, IndustryData> = {
  "trades-home-services": {
    "slug": "trades-home-services",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Marketing for Trades & Home Services | XYZ Studio",
      "description": "Tap-to-call websites, local SEO, Google and Local Services Ads and job-site content for plumbers, electricians, HVAC, roofers and contractors.",
      "path": "/industries/trades-home-services",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndTrades.jpg"
    },
    "bcCurrent": "Trades & home services",
    "eyebrow": "For trades and home service businesses",
    "h1": "Websites, SEO and ads for trades and home service businesses in {{ v.city }}",
    "heroIntro": "XYZ Studio helps {{ v.city }} plumbers, electricians, HVAC companies, roofers, contractors, landscapers and cleaners win more jobs online. We build fast, tap-to-call websites, rank you in the Google Maps pack, run Google and Local Services Ads, and create job-site content for social media.",
    "heroTags": [
      "Plumbers",
      "Electricians",
      "HVAC & furnace",
      "Roofers",
      "General contractors",
      "Landscapers"
    ],
    "formKicker": "Free trades growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Can customers call you in one tap from your website?",
      "Do you have a page for each service you offer?",
      "Do you appear in the top 3 on Google Maps for your main service?"
    ],
    "chTitle": "What trades and home service businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Leads go to whoever answers first",
        "body": "Homeowners call the first business that looks trustworthy. Slow sites and hidden phone numbers lose jobs."
      },
      {
        "title": "Busy seasons, quiet seasons",
        "body": "Work floods in during peak months and dries up in between."
      },
      {
        "title": "Lead sites eat your margin",
        "body": "Paying shared-lead platforms for jobs your competitors also get."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a trades business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "emergency plumber near me",
      "roof repair cost {{ v.city }}",
      "best electrician in {{ v.city }}"
    ],
    "aiPrompt": "“Who's a reliable furnace repair company near me in {{ v.city }}?”",
    "planTitle": "Trades & home services marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for plumbers, electricians and other trades and home service businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for trades",
        "points": [
          "Tap-to-call header and instant quote form on every page",
          "A page for every service and every area you cover",
          "Online booking and job photo galleries"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for trades",
        "points": [
          "Google Business Profile optimized for each service category",
          "Local service + city pages that rank",
          "Review system that turns finished jobs into 5-star reviews"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for trades",
        "points": [
          "Before-and-after reels from real jobs",
          "Team and truck content that builds trust",
          "Seasonal tips that keep you top of mind"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for trades",
        "points": [
          "Google Search ads for urgent, high-intent jobs",
          "Google Local Services Ads (pay per lead)",
          "Meta retargeting for bigger renovation projects"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for trades",
    "ftTitle": "Features every trades website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Instant quote forms",
        "body": "Short forms with photo upload so customers can show you the problem."
      },
      {
        "n": "02",
        "title": "Service area pages",
        "body": "A page for each city and neighbourhood you serve."
      },
      {
        "n": "03",
        "title": "Click-to-call everywhere",
        "body": "One tap from any page, with call tracking."
      },
      {
        "n": "04",
        "title": "Reviews on every page",
        "body": "Your Google rating and real reviews where they matter most."
      },
      {
        "n": "05",
        "title": "Emergency banners",
        "body": "Highlight 24/7 or same-day service when it counts."
      },
      {
        "n": "06",
        "title": "Financing & warranties",
        "body": "Clear info that helps customers say yes to bigger jobs."
      }
    ],
    "csLabel": "PLUMBERS · {{v.city}}",
    "csMetric": "+210%",
    "csTitle": "More booked service calls for Pacific Coast Plumbing",
    "csQuote": "We went from relying on shared lead apps to ranking #1 on Maps and booking steady local jobs every week.",
    "chkTitle": "Is your trades business ready to grow online?",
    "niches": [
      {
        "href": "/industries/trades-home-services/plumbers",
        "nicheSlug": "plumbers",
        "label": "Plumbers in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/electricians",
        "nicheSlug": "electricians",
        "label": "Electricians in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/hvac-furnace",
        "nicheSlug": "hvac-furnace",
        "label": "HVAC & furnace in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/roofers",
        "nicheSlug": "roofers",
        "label": "Roofers in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/general-contractors",
        "nicheSlug": "general-contractors",
        "label": "General contractors in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/landscapers",
        "nicheSlug": "landscapers",
        "label": "Landscapers in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/cleaning-companies",
        "nicheSlug": "cleaning-companies",
        "label": "Cleaning companies in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/painters",
        "nicheSlug": "painters",
        "label": "Painters in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/pest-control",
        "nicheSlug": "pest-control",
        "label": "Pest control in {{ v.city }}"
      },
      {
        "href": "/industries/trades-home-services/garage-doors",
        "nicheSlug": "garage-doors",
        "label": "Garage doors in {{ v.city }}"
      }
    ],
    "faqTitle": "Trades & home services marketing FAQ",
    "faqs": [
      {
        "q": "How do trades businesses get more leads online?",
        "a": "The biggest wins are usually local SEO and a strong Google Business Profile, a fast tap-to-call website, steady reviews and Google Search or Local Services Ads for urgent jobs."
      },
      {
        "q": "Are Google Local Services Ads worth it for trades?",
        "a": "For eligible categories, often yes: you pay per lead and appear at the very top of results with a Google badge."
      },
      {
        "q": "Should I stop using shared-lead websites?",
        "a": "Many clients reduce them once their own website and Google presence bring in exclusive leads."
      },
      {
        "q": "Do you work with {{ v.city }} contractors?",
        "a": "Yes, with trades and home service businesses across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "How fast can I get more calls?",
        "a": "Google Ads can bring calls within days; local SEO builds over [X–Y] months."
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      },
      {
        "href": "/industries/gyms-fitness",
        "label": "Gyms & fitness"
      }
    ],
    "ctaTitle": "Let's grow your trades business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "real-estate": {
    "slug": "real-estate",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Real Estate Websites & Marketing in {{ v.city }} | XYZ Studio",
      "description": "MLS®-powered websites, neighbourhood SEO, listing reels and lead ads for realtors, teams and brokerages. Built on CREA DDF® data.",
      "path": "/industries/real-estate",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndRealEstate.jpg"
    },
    "bcCurrent": "Real estate",
    "eyebrow": "For real estate businesses",
    "h1": "Real estate websites and marketing for agents and brokerages in {{ v.city }}",
    "heroIntro": "XYZ Studio builds MLS®-powered real estate websites and runs marketing for {{ v.city }} realtors, teams, brokerages and developers. We've built listing platforms on live CREA DDF® data, and we combine them with neighbourhood SEO, listing reels and lead-generating ads to bring you buyers and sellers.",
    "heroTags": [
      "Realtors",
      "Real estate teams",
      "Brokerages",
      "Pre-construction & developers",
      "Property managers",
      "Mortgage brokers"
    ],
    "formKicker": "Free real estate growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Do buyers register on your website to save listings?",
      "Do you have a page for each neighbourhood you serve?",
      "Do you post listing videos every week?"
    ],
    "chTitle": "What real estate businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Your site looks like every other agent's",
        "body": "Template IDX sites don't show your expertise or capture leads."
      },
      {
        "title": "Leads are expensive and cold",
        "body": "Portal leads are shared and hard to convert."
      },
      {
        "title": "Social takes too much time",
        "body": "Filming listings and market updates every week is a job in itself."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a real estate business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "homes for sale in [neighbourhood]",
      "best realtor in {{ v.city }}",
      "what's my home worth {{ v.city }}"
    ],
    "aiPrompt": "“Which realtor knows [neighbourhood] in {{ v.city }} best?”",
    "planTitle": "Real estate marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for realtors, real estate teams and other real estate businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for real estate",
        "points": [
          "MLS®/IDX listing search with saved searches and alerts",
          "Home valuation tool that captures seller leads",
          "Agent, team and brokerage websites with CRM integration"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for real estate",
        "points": [
          "Neighbourhood guide pages that rank for local searches",
          "Listing and condo building pages",
          "Google Business Profile and review growth"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for real estate",
        "points": [
          "Listing reels and virtual tours",
          "Monthly market update videos",
          "Personal brand content for agents"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for real estate",
        "points": [
          "Meta lead ads for buyers and sellers",
          "Google Search ads for home valuations",
          "Retargeting for listing viewers"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for real estate",
    "ftTitle": "Features every real estate website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Live MLS® listings",
        "body": "Listing search powered by CREA DDF® or your IDX provider."
      },
      {
        "n": "02",
        "title": "Saved searches & alerts",
        "body": "Buyers register to save homes, so you capture their details."
      },
      {
        "n": "03",
        "title": "Home valuation tool",
        "body": "A seller lead magnet that works around the clock."
      },
      {
        "n": "04",
        "title": "Neighbourhood guides",
        "body": "Local pages that show expertise and rank on Google."
      },
      {
        "n": "05",
        "title": "CRM integration",
        "body": "Leads go straight into your CRM or inbox."
      },
      {
        "n": "06",
        "title": "Agent profiles",
        "body": "Team pages with listings, reviews and contact options."
      }
    ],
    "csLabel": "REAL ESTATE · {{v.city}}",
    "csMetric": "+185%",
    "csTitle": "More organic buyer inquiries for BC Real Estate Market",
    "csQuote": "Our MLS® search pages now load in under a second and bring in qualified buyer and seller leads daily.",
    "chkTitle": "Is your real estate business ready to grow online?",
    "niches": [
      {
        "href": "/industries/real-estate/realtors",
        "nicheSlug": "realtors",
        "label": "Realtors in {{ v.city }}"
      },
      {
        "href": "/industries/real-estate/real-estate-teams",
        "nicheSlug": "real-estate-teams",
        "label": "Real estate teams in {{ v.city }}"
      },
      {
        "href": "/industries/real-estate/brokerages",
        "nicheSlug": "brokerages",
        "label": "Brokerages in {{ v.city }}"
      },
      {
        "href": "/industries/real-estate/pre-construction-developers",
        "nicheSlug": "pre-construction-developers",
        "label": "Pre-construction & developers in {{ v.city }}"
      },
      {
        "href": "/industries/real-estate/property-managers",
        "nicheSlug": "property-managers",
        "label": "Property managers in {{ v.city }}"
      },
      {
        "href": "/industries/real-estate/mortgage-brokers",
        "nicheSlug": "mortgage-brokers",
        "label": "Mortgage brokers in {{ v.city }}"
      },
      {
        "href": "/industries/real-estate/commercial-real-estate",
        "nicheSlug": "commercial-real-estate",
        "label": "Commercial real estate in {{ v.city }}"
      }
    ],
    "faqTitle": "Real estate marketing FAQ",
    "faqs": [
      {
        "q": "Can you build a website with live MLS® listings?",
        "a": "Yes. We've built listing platforms on CREA DDF® data and can work with your board's IDX options."
      },
      {
        "q": "How do realtors get seller leads online?",
        "a": "Home valuation tools, neighbourhood expertise content, Google Search ads and Meta lead ads work well together."
      },
      {
        "q": "Do you follow MLS® and REALTOR® branding rules?",
        "a": "Yes. We build within CREA and board guidelines. [Adjust to your experience.]"
      },
      {
        "q": "Do you work with {{ v.city }} realtors?",
        "a": "Yes, with agents, teams and brokerages across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Can you connect to my CRM?",
        "a": "Usually yes, including popular real estate CRMs."
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      },
      {
        "href": "/industries/gyms-fitness",
        "label": "Gyms & fitness"
      }
    ],
    "ctaTitle": "Let's grow your real estate business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "clinics-wellness": {
    "slug": "clinics-wellness",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Clinic & Wellness Marketing in {{ v.city }} | XYZ Studio",
      "description": "Websites with online booking, local SEO for treatments, educational social content and patient-acquisition ads for dental, physio and wellness clinics.",
      "path": "/industries/clinics-wellness",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndClinics.jpg"
    },
    "bcCurrent": "Clinics & wellness",
    "eyebrow": "For clinic and wellness businesses",
    "h1": "Websites and marketing for clinics and wellness businesses in {{ v.city }}",
    "heroIntro": "XYZ Studio helps {{ v.city }} dental offices, physiotherapy, chiropractic, massage, optometry and med spa clinics attract new patients. We build clinic websites with online booking, rank you for treatments in your area, create educational content for social media and run patient-acquisition ads.",
    "heroTags": [
      "Dental clinics",
      "Physiotherapy",
      "Chiropractors",
      "Massage therapy",
      "Optometry",
      "Med spas"
    ],
    "formKicker": "Free clinic growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Can patients book online in under a minute?",
      "Does each treatment have its own page?",
      "Do you get new Google reviews every month?"
    ],
    "chTitle": "What clinic and wellness businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "New patients choose someone else",
        "body": "They book with the clinic that's easiest to find and book online."
      },
      {
        "title": "Empty appointment slots",
        "body": "Unfilled slots in your schedule are lost revenue."
      },
      {
        "title": "Advertising rules are strict",
        "body": "Health advertising has rules you can't afford to get wrong."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a clinic business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "physio near me open Saturday",
      "dentist accepting new patients {{ v.city }}",
      "massage therapy direct billing {{ v.city }}"
    ],
    "aiPrompt": "“What's a good physio clinic near me in {{ v.city }} that direct bills?”",
    "planTitle": "Clinics & wellness marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for dental clinics, physiotherapy and other clinic and wellness businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for clinic",
        "points": [
          "Clinic websites with online booking front and centre",
          "Treatment and condition pages written for patients",
          "Practitioner profiles and insurance information"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for clinic",
        "points": [
          "Local SEO for every treatment you offer",
          "Google Business Profile, reviews and Q&A",
          "Health content that answers patient questions"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for clinic",
        "points": [
          "Educational reels and exercise tips",
          "Meet-the-team videos that make patients comfortable",
          "Community and event content"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for clinic",
        "points": [
          "Google Search ads for high-intent treatments",
          "Meta ads for new-patient offers",
          "Retargeting for booking-page visitors"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for clinic",
    "ftTitle": "Features every clinic website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Online booking",
        "body": "Integration with Jane, ClinicSense or your booking system. [Adjust to tools you support.]"
      },
      {
        "n": "02",
        "title": "Treatment pages",
        "body": "Clear pages for each service and common condition."
      },
      {
        "n": "03",
        "title": "Practitioner bios",
        "body": "Credentials and photos that build trust."
      },
      {
        "n": "04",
        "title": "Direct billing info",
        "body": "Insurance and payment details up front."
      },
      {
        "n": "05",
        "title": "Patient reviews",
        "body": "Real reviews shown on key pages."
      },
      {
        "n": "06",
        "title": "Accessibility",
        "body": "Readable, accessible design for every patient."
      }
    ],
    "csLabel": "DENTAL CLINICS · {{v.city}}",
    "csMetric": "3.2×",
    "csTitle": "More online patient bookings for Harbour Dental & Wellness",
    "csQuote": "Patients find our treatment pages on Google Maps and book appointments straight from their phone in seconds.",
    "chkTitle": "Is your clinic business ready to grow online?",
    "niches": [
      {
        "href": "/industries/clinics-wellness/dental-clinics",
        "nicheSlug": "dental-clinics",
        "label": "Dental clinics in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/physiotherapy",
        "nicheSlug": "physiotherapy",
        "label": "Physiotherapy in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/chiropractors",
        "nicheSlug": "chiropractors",
        "label": "Chiropractors in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/massage-therapy",
        "nicheSlug": "massage-therapy",
        "label": "Massage therapy in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/optometry",
        "nicheSlug": "optometry",
        "label": "Optometry in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/med-spas",
        "nicheSlug": "med-spas",
        "label": "Med spas in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/naturopaths",
        "nicheSlug": "naturopaths",
        "label": "Naturopaths in {{ v.city }}"
      },
      {
        "href": "/industries/clinics-wellness/counselling-practices",
        "nicheSlug": "counselling-practices",
        "label": "Counselling practices in {{ v.city }}"
      }
    ],
    "faqTitle": "Clinics & wellness marketing FAQ",
    "faqs": [
      {
        "q": "How do clinics get more new patients online?",
        "a": "Online booking, local SEO for each treatment, steady reviews and targeted search ads are the biggest levers."
      },
      {
        "q": "Can you integrate our booking system?",
        "a": "Usually yes. We work with common clinic booking platforms. [Adjust.]"
      },
      {
        "q": "Do you follow health advertising guidelines?",
        "a": "Yes. We keep claims accurate and follow platform and regulatory college rules. [Adjust.]"
      },
      {
        "q": "Do you work with {{ v.city }} clinics?",
        "a": "Yes, with clinics across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Can you help with multiple locations?",
        "a": "Yes, with location pages and profiles for each clinic."
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      },
      {
        "href": "/industries/gyms-fitness",
        "label": "Gyms & fitness"
      }
    ],
    "ctaTitle": "Let's grow your clinic business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "restaurants-cafes": {
    "slug": "restaurants-cafes",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Restaurant & Café Marketing in {{ v.city }} | XYZ Studio",
      "description": "Mobile menus, reservations, direct ordering, food reels and local ads that fill more tables for restaurants, cafés and caterers.",
      "path": "/industries/restaurants-cafes",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndRestaurants.jpg"
    },
    "bcCurrent": "Restaurants & cafés",
    "eyebrow": "For restaurant and café businesses",
    "h1": "Websites, social media and ads for restaurants and cafés in {{ v.city }}",
    "heroIntro": "XYZ Studio helps {{ v.city }} restaurants, cafés, bakeries, caterers and venues fill more tables. We build mobile menus with reservations and ordering, keep your Google and Yelp listings sharp, create food reels that make people hungry and run local ads for launches and events.",
    "heroTags": [
      "Restaurants",
      "Cafés & coffee shops",
      "Bakeries",
      "Bars & pubs",
      "Caterers",
      "Food trucks"
    ],
    "formKicker": "Free restaurant growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Is your menu a fast web page, not a PDF?",
      "Can customers book or order directly from your site?",
      "Do you post food videos every week?"
    ],
    "chTitle": "What restaurant and café businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Diners decide in minutes",
        "body": "They pick from photos, reviews and what's nearby, on their phones."
      },
      {
        "title": "Delivery apps take a big cut",
        "body": "Commission-heavy apps eat into every order."
      },
      {
        "title": "Social media never stops",
        "body": "Fresh content every week is hard during service."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a restaurant business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "best brunch in {{ v.city }}",
      "restaurants open late near me",
      "[cuisine] catering {{ v.city }}"
    ],
    "aiPrompt": "“Where should I go for a birthday dinner in {{ v.city }}?”",
    "planTitle": "Restaurants & cafés marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for restaurants, cafés & coffee shops and other restaurant and café businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for restaurant",
        "points": [
          "Mobile menus that load instantly",
          "Reservations and direct online ordering",
          "Catering and event enquiry forms"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for restaurant",
        "points": [
          "Google, Yelp and Maps listings kept accurate",
          "Menu and cuisine pages that rank locally",
          "Review growth and replies"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for restaurant",
        "points": [
          "Food reels, specials and behind-the-scenes",
          "Creator and influencer collaborations",
          "Event and launch campaigns"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for restaurant",
        "points": [
          "Meta and TikTok ads for local reach",
          "Google ads for catering and events",
          "Promotions for slow days"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for restaurant",
    "ftTitle": "Features every restaurant website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Mobile-first menu",
        "body": "Fast, readable menus with photos, not PDFs."
      },
      {
        "n": "02",
        "title": "Reservations",
        "body": "Booking through your preferred platform."
      },
      {
        "n": "03",
        "title": "Direct ordering",
        "body": "Online ordering without big app commissions."
      },
      {
        "n": "04",
        "title": "Catering & events",
        "body": "Enquiry forms for larger bookings."
      },
      {
        "n": "05",
        "title": "Hours & location",
        "body": "Always-accurate info across Google and your site."
      },
      {
        "n": "06",
        "title": "Gift cards",
        "body": "Sell gift cards online. [Adjust.]"
      }
    ],
    "csLabel": "RESTAURANTS · {{v.city}}",
    "csMetric": "+165%",
    "csTitle": "More direct table reservations for Cedar & Salt Bistro",
    "csQuote": "Our weekend tables fill through direct website reservations and local Google searches instead of paying third-party commissions.",
    "chkTitle": "Is your restaurant business ready to grow online?",
    "niches": [
      {
        "href": "/industries/restaurants-cafes/restaurants",
        "nicheSlug": "restaurants",
        "label": "Restaurants in {{ v.city }}"
      },
      {
        "href": "/industries/restaurants-cafes/cafes-coffee-shops",
        "nicheSlug": "cafes-coffee-shops",
        "label": "Cafés & coffee shops in {{ v.city }}"
      },
      {
        "href": "/industries/restaurants-cafes/bakeries",
        "nicheSlug": "bakeries",
        "label": "Bakeries in {{ v.city }}"
      },
      {
        "href": "/industries/restaurants-cafes/bars-pubs",
        "nicheSlug": "bars-pubs",
        "label": "Bars & pubs in {{ v.city }}"
      },
      {
        "href": "/industries/restaurants-cafes/caterers",
        "nicheSlug": "caterers",
        "label": "Caterers in {{ v.city }}"
      },
      {
        "href": "/industries/restaurants-cafes/food-trucks",
        "nicheSlug": "food-trucks",
        "label": "Food trucks in {{ v.city }}"
      },
      {
        "href": "/industries/restaurants-cafes/event-venues",
        "nicheSlug": "event-venues",
        "label": "Event venues in {{ v.city }}"
      }
    ],
    "faqTitle": "Restaurants & cafés marketing FAQ",
    "faqs": [
      {
        "q": "How do restaurants get more customers online?",
        "a": "Accurate Google listings with great photos, steady reviews, short-form food videos and local social ads."
      },
      {
        "q": "Can you reduce our reliance on delivery apps?",
        "a": "Direct online ordering on your own site can move regulars away from high-commission apps."
      },
      {
        "q": "Do you work with influencers?",
        "a": "Yes, we can organize local creator collaborations. [Adjust.]"
      },
      {
        "q": "Do you work with {{ v.city }} restaurants?",
        "a": "Yes, across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Can you film at our restaurant?",
        "a": "[Adjust: yes, on-site food and team shoots.]"
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/gyms-fitness",
        "label": "Gyms & fitness"
      }
    ],
    "ctaTitle": "Let's grow your restaurant business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "gyms-fitness": {
    "slug": "gyms-fitness",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Gym & Fitness Studio Marketing and Apps | XYZ Studio",
      "description": "Member apps, class booking, local SEO, workout content and trial-offer ads that grow memberships for gyms and fitness studios.",
      "path": "/industries/gyms-fitness",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndFitness.jpg"
    },
    "bcCurrent": "Gyms & fitness",
    "eyebrow": "For gym and fitness businesses",
    "h1": "Websites, apps and marketing for gyms and fitness studios in {{ v.city }}",
    "heroIntro": "XYZ Studio helps {{ v.city }} gyms, studios, personal trainers and martial arts schools grow memberships. We build member apps and class booking, rank you for local fitness searches, create workout content for social media and run trial-offer ads that convert into members. Our team has built full gym management apps.",
    "heroTags": [
      "Gyms",
      "Yoga & pilates studios",
      "CrossFit boxes",
      "Personal trainers",
      "Martial arts",
      "Dance studios"
    ],
    "formKicker": "Free fitness growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Can people book a class or trial online?",
      "Do you post workout videos every week?",
      "Do you run ads for trial offers?"
    ],
    "chTitle": "What gym and fitness businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Members join and quietly leave",
        "body": "Retention is as hard as acquisition."
      },
      {
        "title": "Peaks and dips",
        "body": "Sign-ups spike in January and drop in summer."
      },
      {
        "title": "Generic software",
        "body": "Booking tools that don't fit your classes or brand."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a fitness business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "gym near me with classes",
      "yoga studio {{ v.city }}",
      "personal trainer {{ v.city }}"
    ],
    "aiPrompt": "“What's the best gym for beginners near me in {{ v.city }}?”",
    "planTitle": "Gyms & fitness marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for gyms, yoga & pilates studios and other gym and fitness businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for fitness",
        "points": [
          "Member apps for booking, check-in and payments",
          "Class schedules and membership sign-up flows",
          "Admin dashboards for owners and coaches"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for fitness",
        "points": [
          "Local SEO for classes, programs and neighbourhoods",
          "Google Business Profile with class photos",
          "Program pages that rank"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for fitness",
        "points": [
          "Workout reels and coach tips",
          "Member transformation stories",
          "Challenges that build community"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for fitness",
        "points": [
          "Meta and TikTok trial offers",
          "Google ads for high-intent searches",
          "Retargeting for trial sign-ups"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for fitness",
    "ftTitle": "Features every fitness website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Class booking",
        "body": "Real-time schedules and booking."
      },
      {
        "n": "02",
        "title": "Membership sign-up",
        "body": "Online joining with payments."
      },
      {
        "n": "03",
        "title": "Member app",
        "body": "Book, check in and track progress. [Built on our gym platform experience.]"
      },
      {
        "n": "04",
        "title": "Trial offers",
        "body": "Landing pages for free passes and intro deals."
      },
      {
        "n": "05",
        "title": "Coach profiles",
        "body": "Bios and specialties that build trust."
      },
      {
        "n": "06",
        "title": "Referral programs",
        "body": "Turn members into marketers."
      }
    ],
    "csLabel": "GYMS & FITNESS · {{v.city}}",
    "csMetric": "45+",
    "csTitle": "Connected club launches powered by Fitfob",
    "csQuote": "Members sign up, scan in, and book classes from one app while our clubs cut front-desk admin in half.",
    "chkTitle": "Is your fitness business ready to grow online?",
    "niches": [
      {
        "href": "/industries/gyms-fitness/gyms",
        "nicheSlug": "gyms",
        "label": "Gyms in {{ v.city }}"
      },
      {
        "href": "/industries/gyms-fitness/yoga-pilates-studios",
        "nicheSlug": "yoga-pilates-studios",
        "label": "Yoga & pilates studios in {{ v.city }}"
      },
      {
        "href": "/industries/gyms-fitness/crossfit-boxes",
        "nicheSlug": "crossfit-boxes",
        "label": "CrossFit boxes in {{ v.city }}"
      },
      {
        "href": "/industries/gyms-fitness/personal-trainers",
        "nicheSlug": "personal-trainers",
        "label": "Personal trainers in {{ v.city }}"
      },
      {
        "href": "/industries/gyms-fitness/martial-arts",
        "nicheSlug": "martial-arts",
        "label": "Martial arts in {{ v.city }}"
      },
      {
        "href": "/industries/gyms-fitness/dance-studios",
        "nicheSlug": "dance-studios",
        "label": "Dance studios in {{ v.city }}"
      },
      {
        "href": "/industries/gyms-fitness/boutique-fitness",
        "nicheSlug": "boutique-fitness",
        "label": "Boutique fitness in {{ v.city }}"
      }
    ],
    "faqTitle": "Gyms & fitness marketing FAQ",
    "faqs": [
      {
        "q": "How do gyms get more members online?",
        "a": "Trial-offer ads on Meta and TikTok, strong local SEO, easy online booking and community-driven social content."
      },
      {
        "q": "Can you build a gym app?",
        "a": "Yes. Our team has built admin, club-owner and member apps for gyms."
      },
      {
        "q": "How do I reduce member churn?",
        "a": "Easy booking, community content and referral programs all help keep members engaged."
      },
      {
        "q": "Do you work with {{ v.city }} gyms?",
        "a": "Yes, across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Can you integrate our current booking software?",
        "a": "Often yes, or we can build a custom solution."
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      }
    ],
    "ctaTitle": "Let's grow your fitness business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "professional-services": {
    "slug": "professional-services",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "Marketing for Law Firms & Accountants | XYZ Studio",
      "description": "Credible websites, SEO, AEO & GEO content, LinkedIn and search ads that win high-value clients for lawyers, accountants and consultants.",
      "path": "/industries/professional-services",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndProfessional.jpg"
    },
    "bcCurrent": "Professional services",
    "eyebrow": "For professional services businesses",
    "h1": "Websites and marketing for law firms, accountants and professional services in {{ v.city }}",
    "heroIntro": "XYZ Studio helps {{ v.city }} law firms, accountants, immigration consultants, insurance brokers and consultants win high-value clients. We build credible websites with consultation booking, create content that answers clients' real questions for SEO, AEO and GEO, grow LinkedIn presence and run targeted search and LinkedIn ads.",
    "heroTags": [
      "Law firms",
      "Accountants & bookkeepers",
      "Immigration consultants",
      "Insurance brokers",
      "Financial advisors",
      "Consultants"
    ],
    "formKicker": "Free professional services growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Does each of your services have a detailed page?",
      "Can clients book a consultation online?",
      "Do you publish helpful articles or videos?"
    ],
    "chTitle": "What professional services businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Clients compare carefully",
        "body": "High-value clients research several firms before calling."
      },
      {
        "title": "Expertise is hard to show",
        "body": "A generic site doesn't prove you're the right expert."
      },
      {
        "title": "Referrals aren't enough",
        "body": "Word of mouth alone limits growth."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a professional services business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "small business accountant near me",
      "immigration consultant {{ v.city }}",
      "how much does a lawyer cost in BC"
    ],
    "aiPrompt": "“Who's a trusted accountant for a small business in {{ v.city }}?”",
    "planTitle": "Professional services marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for law firms, accountants & bookkeepers and other professional services businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for professional services",
        "points": [
          "Professional websites with practice-area pages",
          "Consultation booking with secure intake forms",
          "Client portals for documents. [Adjust.]"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for professional services",
        "points": [
          "Practice-area and FAQ content that ranks",
          "AEO and GEO so AI tools cite your expertise",
          "Google Business Profile and reviews"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for professional services",
        "points": [
          "LinkedIn thought leadership for partners",
          "Short explainer videos on common questions",
          "Firm news and community content"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for professional services",
        "points": [
          "Google Search ads for high-intent queries",
          "LinkedIn ads for B2B clients",
          "Retargeting for consultation pages"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for professional services",
    "ftTitle": "Features every professional services website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Practice-area pages",
        "body": "A detailed page for every service you offer."
      },
      {
        "n": "02",
        "title": "Consultation booking",
        "body": "Book a call or meeting online."
      },
      {
        "n": "03",
        "title": "Secure intake forms",
        "body": "Collect details before the first meeting."
      },
      {
        "n": "04",
        "title": "Credentials & bios",
        "body": "Qualifications, memberships and experience."
      },
      {
        "n": "05",
        "title": "Resource library",
        "body": "Guides and FAQs that build trust."
      },
      {
        "n": "06",
        "title": "Multilingual options",
        "body": "Content in the languages your clients speak. [Adjust.]"
      }
    ],
    "csLabel": "LAW FIRMS · {{v.city}}",
    "csMetric": "+140%",
    "csTitle": "Qualified consultation requests for Westcoast Legal Group",
    "csQuote": "We now show up clearly for high-intent local searches and AI recommendations with clients who are ready to retain.",
    "chkTitle": "Is your professional services business ready to grow online?",
    "niches": [
      {
        "href": "/industries/professional-services/law-firms",
        "nicheSlug": "law-firms",
        "label": "Law firms in {{ v.city }}"
      },
      {
        "href": "/industries/professional-services/accountants-bookkeepers",
        "nicheSlug": "accountants-bookkeepers",
        "label": "Accountants & bookkeepers in {{ v.city }}"
      },
      {
        "href": "/industries/professional-services/immigration-consultants",
        "nicheSlug": "immigration-consultants",
        "label": "Immigration consultants in {{ v.city }}"
      },
      {
        "href": "/industries/professional-services/insurance-brokers",
        "nicheSlug": "insurance-brokers",
        "label": "Insurance brokers in {{ v.city }}"
      },
      {
        "href": "/industries/professional-services/financial-advisors",
        "nicheSlug": "financial-advisors",
        "label": "Financial advisors in {{ v.city }}"
      },
      {
        "href": "/industries/professional-services/consultants",
        "nicheSlug": "consultants",
        "label": "Consultants in {{ v.city }}"
      },
      {
        "href": "/industries/professional-services/architects-engineers",
        "nicheSlug": "architects-engineers",
        "label": "Architects & engineers in {{ v.city }}"
      }
    ],
    "faqTitle": "Professional services marketing FAQ",
    "faqs": [
      {
        "q": "How do law firms and accountants get clients online?",
        "a": "Detailed practice-area pages, helpful content, strong reviews, Google Search ads and LinkedIn for B2B."
      },
      {
        "q": "Do you follow professional advertising rules?",
        "a": "Yes. We keep claims accurate and work within your regulator's rules. [Adjust.]"
      },
      {
        "q": "Can AI tools recommend my firm?",
        "a": "They can. Clear, expert content and consistent listings improve your chances."
      },
      {
        "q": "Do you work with {{ v.city }} firms?",
        "a": "Yes, across {{ v.city }} and {{ v.prov }}."
      },
      {
        "q": "Can you write content in other languages?",
        "a": "[Adjust: e.g. Punjabi, Hindi, French, Mandarin.]"
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      }
    ],
    "ctaTitle": "Let's grow your professional services business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "ecommerce-retail": {
    "slug": "ecommerce-retail",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "E-commerce Development & Marketing in Canada | XYZ Studio",
      "description": "Fast Shopify and headless stores, product SEO, UGC content and Meta, TikTok and Google Shopping campaigns focused on ROAS.",
      "path": "/industries/ecommerce-retail",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndEcommerce.jpg"
    },
    "bcCurrent": "E-commerce & retail",
    "eyebrow": "For e-commerce and retail businesses",
    "h1": "E-commerce development and marketing for online stores in {{ v.city }} and across Canada",
    "heroIntro": "XYZ Studio builds and grows online stores for Canadian brands and retailers. We develop fast Shopify and headless storefronts, optimize product and category SEO, create UGC-style content and run Meta, TikTok and Google Shopping campaigns focused on return on ad spend.",
    "heroTags": [
      "Shopify stores",
      "D2C brands",
      "Fashion & apparel",
      "Beauty & skincare",
      "Home goods",
      "Food & beverage"
    ],
    "formKicker": "Free e-commerce growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Does your store load in under 3 seconds on mobile?",
      "Do you retarget people who abandon their cart?",
      "Do you refresh your ad creative every month?"
    ],
    "chTitle": "What e-commerce and retail businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Ad costs keep climbing",
        "body": "Rising costs per click squeeze your margins."
      },
      {
        "title": "Carts get abandoned",
        "body": "Shoppers add to cart and disappear."
      },
      {
        "title": "Content can't keep up",
        "body": "Ads need fresh creative every few weeks."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a e-commerce business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "buy [product] online Canada",
      "[product] free shipping Canada",
      "best Canadian [product] brand"
    ],
    "aiPrompt": "“What's a good Canadian brand for [product]?”",
    "planTitle": "E-commerce & retail marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for shopify stores, d2c brands and other e-commerce and retail businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for e-commerce",
        "points": [
          "Fast Shopify or headless storefronts",
          "Checkout and cart tuned for conversions",
          "Integrations with inventory, shipping and POS"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for e-commerce",
        "points": [
          "Product and category SEO",
          "Schema for rich results",
          "Content that answers buying questions"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for e-commerce",
        "points": [
          "UGC-style videos and product reels",
          "Creator collaborations",
          "Launch and seasonal campaigns"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for e-commerce",
        "points": [
          "Meta and TikTok campaigns optimized for ROAS",
          "Google Shopping and Performance Max",
          "Retargeting and abandoned-cart flows"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for e-commerce",
    "ftTitle": "Features every e-commerce website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "Fast storefront",
        "body": "Quick-loading product and category pages."
      },
      {
        "n": "02",
        "title": "Smart search & filters",
        "body": "Help shoppers find products fast."
      },
      {
        "n": "03",
        "title": "Reviews & UGC",
        "body": "Real customer photos and reviews."
      },
      {
        "n": "04",
        "title": "Abandoned cart recovery",
        "body": "Email and SMS flows. [Adjust.]"
      },
      {
        "n": "05",
        "title": "Canadian shipping & taxes",
        "body": "Clear shipping, GST/HST/PST and returns info."
      },
      {
        "n": "06",
        "title": "Product feeds",
        "body": "Feeds for Google Shopping, Meta and TikTok."
      }
    ],
    "csLabel": "SHOPIFY STORES · {{v.city}}",
    "csMetric": "4.2×",
    "csTitle": "Return on ad spend for Northern Brew Co.",
    "csQuote": "Speeding up our product pages and refreshing our Meta and Google Shopping creative turned paid ads into our #1 growth channel.",
    "chkTitle": "Is your e-commerce business ready to grow online?",
    "niches": [
      {
        "href": "/industries/ecommerce-retail/shopify-stores",
        "nicheSlug": "shopify-stores",
        "label": "Shopify stores in {{ v.city }}"
      },
      {
        "href": "/industries/ecommerce-retail/d2c-brands",
        "nicheSlug": "d2c-brands",
        "label": "D2C brands in {{ v.city }}"
      },
      {
        "href": "/industries/ecommerce-retail/fashion-apparel",
        "nicheSlug": "fashion-apparel",
        "label": "Fashion & apparel in {{ v.city }}"
      },
      {
        "href": "/industries/ecommerce-retail/beauty-skincare",
        "nicheSlug": "beauty-skincare",
        "label": "Beauty & skincare in {{ v.city }}"
      },
      {
        "href": "/industries/ecommerce-retail/home-goods",
        "nicheSlug": "home-goods",
        "label": "Home goods in {{ v.city }}"
      },
      {
        "href": "/industries/ecommerce-retail/food-beverage",
        "nicheSlug": "food-beverage",
        "label": "Food & beverage in {{ v.city }}"
      },
      {
        "href": "/industries/ecommerce-retail/local-retailers",
        "nicheSlug": "local-retailers",
        "label": "Local retailers in {{ v.city }}"
      }
    ],
    "faqTitle": "E-commerce & retail marketing FAQ",
    "faqs": [
      {
        "q": "Shopify or custom e-commerce?",
        "a": "Shopify suits most stores. Headless or custom builds make sense for complex catalogs or unique experiences."
      },
      {
        "q": "How do you improve return on ad spend?",
        "a": "Better creative, tighter audiences, product feeds, landing pages and abandoned-cart recovery."
      },
      {
        "q": "Do you handle product SEO?",
        "a": "Yes: categories, products, schema and content."
      },
      {
        "q": "Do you work with stores outside {{ v.city }}?",
        "a": "Yes, with online brands across Canada."
      },
      {
        "q": "Can you migrate my store?",
        "a": "Yes, with redirects to protect your rankings."
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      }
    ],
    "ctaTitle": "Let's grow your e-commerce business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  },
  "startups-tech": {
    "slug": "startups-tech",
    "city": "Vancouver",
    "prov": "BC",
    "seo": {
      "title": "MVP Development & Growth Marketing for Startups | XYZ Studio",
      "description": "MVPs, web and mobile apps, plus SEO, AEO & GEO and LinkedIn campaigns that help Canadian founders and tech companies launch and grow.",
      "path": "/industries/startups-tech",
      "ogImage": "https://thexyzstudio.ca/assets/og/IndTech.jpg"
    },
    "bcCurrent": "Startups & tech",
    "eyebrow": "For startup and tech businesses",
    "h1": "MVP development and growth marketing for startups and tech companies in {{ v.city }}",
    "heroIntro": "XYZ Studio helps {{ v.city }} founders and tech companies build and grow. We design and develop MVPs, web apps and mobile apps, then drive growth with SEO, AEO and GEO, founder-led LinkedIn content and LinkedIn and Google campaigns for sign-ups and demos.",
    "heroTags": [
      "SaaS",
      "Marketplaces",
      "Mobile apps",
      "B2B tech",
      "Proptech",
      "Healthtech"
    ],
    "formKicker": "Free startup growth plan",
    "formTitle": "What would help your business most?",
    "quiz": [
      "Do you have a clear MVP scope?",
      "Do you have comparison pages against competitors?",
      "Is your founder active on LinkedIn?"
    ],
    "chTitle": "What startup and tech businesses in {{ v.city }} are up against",
    "chCards": [
      {
        "title": "Building takes too long",
        "body": "Months pass before real users see your product."
      },
      {
        "title": "Hard to get noticed",
        "body": "A great product doesn't market itself."
      },
      {
        "title": "Too many vendors",
        "body": "Separate agencies for dev, SEO, content and ads."
      }
    ],
    "searchSubTitle": "They search, ask AI, and compare in minutes",
    "searchSubDesc": "Here are the kinds of searches {{ v.city }} customers make before choosing a startup business. If you don't show up for these, a competitor does.",
    "searchQueries": [
      "[category] software Canada",
      "best [tool] for small business",
      "[competitor] alternative"
    ],
    "aiPrompt": "“What's a good alternative to [competitor] for small teams?”",
    "planTitle": "Startups & tech marketing in {{ v.city }}: how we help you grow",
    "planParas": [
      "Customers looking for saas, marketplaces and other startup and tech businesses in {{ v.city }} have more choice than ever, and most of them start online. They search on Google, check reviews on Maps, scroll Instagram or ask ChatGPT for a recommendation, often within the same few minutes. The businesses that win show up in all of those places with a clear, trustworthy message.",
      "That's why we don't treat your website, SEO, social media and ads as separate projects. We plan them together around how your customers choose, so each channel makes the others stronger. [LOCAL INSIGHT: add 2–3 sentences unique to {{ v.city }} and this industry, e.g. local competition, seasonality or a {{ v.city }} client result.]"
    ],
    "planCards": [
      {
        "accentCard": true,
        "eyebrow": "Project development",
        "title": "Websites, apps & tools for startup",
        "points": [
          "MVP scoping, design and development",
          "Web apps and cross-platform mobile apps",
          "Scalable backends on Next.js, Strapi and PostgreSQL"
        ],
        "href": "/services/project-development",
        "cta": "Explore project development →"
      },
      {
        "accentCard": false,
        "eyebrow": "SEO, AEO & GEO",
        "title": "Get found on Google, Maps & AI for startup",
        "points": [
          "Comparison and alternative pages",
          "Content SEO, AEO and GEO",
          "Technical SEO for web apps"
        ],
        "href": "/services/seo",
        "cta": "Explore seo, aeo & geo →"
      },
      {
        "accentCard": false,
        "eyebrow": "Social media",
        "title": "Content that builds trust for startup",
        "points": [
          "Founder-led LinkedIn content",
          "Product demo and explainer videos",
          "Launch campaigns"
        ],
        "href": "/services/social-media-marketing",
        "cta": "Explore social media →"
      },
      {
        "accentCard": true,
        "eyebrow": "Performance marketing",
        "title": "Ads that bring in customers for startup",
        "points": [
          "LinkedIn ads for B2B sign-ups and demos",
          "Google Search for high-intent queries",
          "Retargeting for trial users"
        ],
        "href": "/services/performance-marketing",
        "cta": "Explore performance marketing →"
      }
    ],
    "ftEyebrow": "Built for startup",
    "ftTitle": "Features every startup website needs",
    "ftCards": [
      {
        "n": "01",
        "title": "MVP in weeks",
        "body": "A focused first version to validate demand."
      },
      {
        "n": "02",
        "title": "Product design",
        "body": "Clickable prototypes tested with users."
      },
      {
        "n": "03",
        "title": "Marketing site",
        "body": "A fast site that explains and converts."
      },
      {
        "n": "04",
        "title": "Analytics",
        "body": "Product and marketing analytics from day one."
      },
      {
        "n": "05",
        "title": "Launch plan",
        "body": "Coordinated launch across channels."
      },
      {
        "n": "06",
        "title": "Ongoing sprints",
        "body": "Keep shipping after launch."
      }
    ],
    "csLabel": "SAAS & TECH · {{v.city}}",
    "csMetric": "500+",
    "csTitle": "Active artists onboarded on Amozart",
    "csQuote": "XYZ Studio engineered our platform and artist dashboards from scratch, giving us speed and full control as we scaled.",
    "chkTitle": "Is your startup business ready to grow online?",
    "niches": [
      {
        "href": "/industries/startups-tech/saas",
        "nicheSlug": "saas",
        "label": "SaaS in {{ v.city }}"
      },
      {
        "href": "/industries/startups-tech/marketplaces",
        "nicheSlug": "marketplaces",
        "label": "Marketplaces in {{ v.city }}"
      },
      {
        "href": "/industries/startups-tech/mobile-apps",
        "nicheSlug": "mobile-apps",
        "label": "Mobile apps in {{ v.city }}"
      },
      {
        "href": "/industries/startups-tech/b2b-tech",
        "nicheSlug": "b2b-tech",
        "label": "B2B tech in {{ v.city }}"
      },
      {
        "href": "/industries/startups-tech/proptech",
        "nicheSlug": "proptech",
        "label": "Proptech in {{ v.city }}"
      },
      {
        "href": "/industries/startups-tech/healthtech",
        "nicheSlug": "healthtech",
        "label": "Healthtech in {{ v.city }}"
      },
      {
        "href": "/industries/startups-tech/music-media-tech",
        "nicheSlug": "music-media-tech",
        "label": "Music & media tech in {{ v.city }}"
      }
    ],
    "faqTitle": "Startups & tech marketing FAQ",
    "faqs": [
      {
        "q": "How long does it take to build an MVP?",
        "a": "Most focused MVPs take [X–Y] weeks from scoping to launch."
      },
      {
        "q": "Do you work with early-stage founders?",
        "a": "Yes, from idea stage to growth."
      },
      {
        "q": "Do I own the code?",
        "a": "Yes, always."
      },
      {
        "q": "Do you work with {{ v.city }} startups?",
        "a": "Yes, and with founders across Canada."
      },
      {
        "q": "Can you help after launch?",
        "a": "Yes, with ongoing development sprints and growth marketing."
      }
    ],
    "otherIndustries": [
      {
        "href": "/industries/trades-home-services",
        "label": "Trades & home services"
      },
      {
        "href": "/industries/real-estate",
        "label": "Real estate"
      },
      {
        "href": "/industries/clinics-wellness",
        "label": "Clinics & wellness"
      },
      {
        "href": "/industries/restaurants-cafes",
        "label": "Restaurants & cafés"
      }
    ],
    "ctaTitle": "Let's grow your startup business",
    "ctaBody": "A free audit of your website, Google presence, social media and ads, with a clear plan for {{ v.city }}."
  }
};

export function getAllIndustryNicheParams(): { industry: string; niche: string }[] {
  const params: { industry: string; niche: string }[] = [];
  for (const ind of Object.values(INDUSTRIES_DATA)) {
    for (const n of ind.niches) {
      if (n.nicheSlug) {
        params.push({ industry: ind.slug, niche: n.nicheSlug });
      }
    }
  }
  return params;
}
