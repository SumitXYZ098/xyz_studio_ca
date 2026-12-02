export interface LegalSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalPageData {
  slug: string;
  title: string;
  breadcrumb: string;
  shortSummary: string;
  sections: LegalSection[];
  seoTitle: string;
  seoDescription: string;
}

export const LEGAL_PAGES: Record<string, LegalPageData> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    breadcrumb: "Privacy Policy",
    shortSummary:
      "We collect only what we need to respond to you and run our business, we never sell your personal information, and you can ask to see, correct or delete it at any time.",
    seoTitle: "Privacy Policy | XYZ Studio",
    seoDescription:
      "How XYZ Studio collects, uses and protects your personal information under PIPEDA and BC PIPA.",
    sections: [
      {
        id: "who-we-are",
        heading: "Who we are",
        paragraphs: [
          "[LEGAL BUSINESS NAME] (“XYZ Studio”, “we”, “us”) is a digital agency based in [CITY], British Columbia, Canada. We follow Canada's Personal Information Protection and Electronic Documents Act (PIPEDA) and British Columbia's Personal Information Protection Act (PIPA).",
          "Our Privacy Officer is responsible for how we handle personal information. You can reach them at privacy@thexyzstudio.ca or [YOUR PHONE].",
        ],
      },
      {
        id: "information-we-collect",
        heading: "Information we collect",
        bullets: [
          "Information you give us: your name, business name, email, phone number, website, and anything you write in a contact form, chat, booking or job application.",
          "Information collected automatically: pages you visit, device and browser type, approximate location, and how you arrived on our site, collected through cookies and analytics tools (see our Cookie Policy).",
          "Information from others: details from scheduling, advertising or review platforms when you interact with us there.",
        ],
      },
      {
        id: "how-we-use-your-information",
        heading: "How we use your information",
        bullets: [
          "To reply to enquiries, prepare audits, proposals and quotes, and deliver our services.",
          "To schedule calls and send service-related messages.",
          "To send marketing emails, only if you have given consent. You can unsubscribe at any time.",
          "To understand how our website is used and improve it, and to measure the results of our advertising.",
          "To review job applications.",
          "To meet legal, accounting and security obligations.",
        ],
      },
      {
        id: "consent",
        heading: "Consent",
        paragraphs: [
          "We collect, use and disclose personal information with your consent, except where the law allows otherwise. When you submit a form you consent to us using your details to respond. Marketing emails require a separate, express opt-in, in line with Canada's Anti-Spam Legislation (CASL).",
          "You can withdraw consent at any time by contacting us, subject to legal or contractual limits.",
        ],
      },
      {
        id: "sharing-and-service-providers",
        heading: "Sharing and service providers",
        bullets: [
          "We do not sell or rent your personal information.",
          "We share information only with service providers who help us operate, such as hosting, email, scheduling, analytics, live chat and customer-management tools, and only for those purposes.",
          "Some of these providers, and members of our team, may be located outside Canada, including in the United States and India, so your information may be processed there and be subject to those countries' laws. We use contracts and safeguards to protect it. [Adjust to your actual providers and team locations.]",
        ],
      },
      {
        id: "how-long-we-keep-it",
        heading: "How long we keep it",
        paragraphs: [
          "We keep personal information only as long as needed for the purposes above or as required by law. Enquiries that don't become projects are deleted after [X] months. Client records are kept for [X] years for legal and tax purposes.",
        ],
      },
      {
        id: "how-we-protect-it",
        heading: "How we protect it",
        paragraphs: [
          "We use reasonable physical, technical and administrative safeguards, including access controls, encryption in transit and reputable service providers. No method of transmission or storage is completely secure.",
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights",
        paragraphs: [
          "You can ask to access the personal information we hold about you, ask us to correct it, or withdraw consent. Email privacy@thexyzstudio.ca and we will respond within 30 days.",
          "If you're not satisfied with our response, you can contact the Office of the Privacy Commissioner of Canada or the Office of the Information and Privacy Commissioner for British Columbia.",
        ],
      },
      {
        id: "children",
        heading: "Children",
        paragraphs: [
          "Our website and services are intended for businesses and are not directed at children.",
        ],
      },
      {
        id: "changes-to-this-policy",
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The “last updated” date at the top shows when it last changed.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    breadcrumb: "Terms of Service",
    shortSummary:
      "These terms cover your use of our website. Client projects are governed by a separate written agreement or proposal.",
    seoTitle: "Terms of Service | XYZ Studio",
    seoDescription: "The terms that apply when you use the XYZ Studio website.",
    sections: [
      {
        id: "acceptance-of-these-terms",
        heading: "Acceptance of these terms",
        paragraphs: [
          "By using thexyzstudio.ca you agree to these terms. If you don't agree, please don't use the site.",
        ],
      },
      {
        id: "our-services",
        heading: "Our services",
        paragraphs: [
          "Information on this site describes our services in general terms. Prices shown as “from” or “starting at” are estimates. Every project is confirmed in a written proposal or agreement, which takes priority over anything on this website.",
        ],
      },
      {
        id: "no-guarantees-of-results",
        heading: "No guarantees of results",
        paragraphs: [
          "We work hard to improve your rankings, leads and sales, but search engines, AI tools, social platforms and ad networks are controlled by third parties. We can't guarantee specific positions, recommendations or results.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "Intellectual property",
        paragraphs: [
          "The content, design, text, graphics and code on this website belong to XYZ Studio or its licensors. You may not copy or reuse them without permission. Ownership of client work is set out in each client agreement.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "Acceptable use",
        paragraphs: [
          "Don't misuse the site: no attempts to disrupt it, gain unauthorized access, scrape it at scale or submit false or harmful information through our forms or chat.",
        ],
      },
      {
        id: "third-party-links-and-tools",
        heading: "Third-party links and tools",
        paragraphs: [
          "Our site links to and uses third-party services such as booking, chat and maps. We're not responsible for their content or practices.",
        ],
      },
      {
        id: "limitation-of-liability",
        heading: "Limitation of liability",
        paragraphs: [
          "The website is provided “as is”. To the extent permitted by law, XYZ Studio is not liable for indirect or consequential losses arising from your use of the site.",
        ],
      },
      {
        id: "governing-law",
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of British Columbia and the federal laws of Canada that apply there.",
        ],
      },
      {
        id: "contact",
        heading: "Contact",
        paragraphs: ["Questions about these terms? Email hello@thexyzstudio.ca."],
      },
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    breadcrumb: "Cookie Policy",
    shortSummary:
      "We use essential cookies to run the site, and, with your permission, analytics and marketing cookies to improve it and measure our ads.",
    seoTitle: "Cookie Policy | XYZ Studio",
    seoDescription:
      "Which cookies the XYZ Studio website uses and how to manage your choices.",
    sections: [
      {
        id: "what-are-cookies",
        heading: "What are cookies?",
        paragraphs: [
          "Cookies are small files stored on your device when you visit a website. Similar technologies include pixels and local storage.",
        ],
      },
      {
        id: "cookies-we-use",
        heading: "Cookies we use",
        bullets: [
          "Essential: needed for the site, forms, chat and your cookie choices to work. Always on.",
          "Analytics: help us understand how visitors use the site, for example Google Analytics 4. Only with your consent.",
          "Marketing: measure and improve our advertising, for example the Google Ads tag, Meta Pixel, LinkedIn Insight Tag and TikTok Pixel. Only with your consent.",
          "[Add a table listing each cookie, its provider, purpose and duration before publishing.]",
        ],
      },
      {
        id: "managing-your-choices",
        heading: "Managing your choices",
        paragraphs: [
          "Use “Cookie settings” in the website footer or banner to change your choices at any time. You can also block or delete cookies in your browser settings, although some parts of the site may not work properly.",
        ],
      },
      {
        id: "updates",
        heading: "Updates",
        paragraphs: [
          "We'll update this policy when the tools we use change.",
        ],
      },
    ],
  },
  accessibility: {
    slug: "accessibility",
    title: "Accessibility Statement",
    breadcrumb: "Accessibility Statement",
    shortSummary:
      "We want everyone to be able to use our website, and we design to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA.",
    seoTitle: "Accessibility Statement | XYZ Studio",
    seoDescription:
      "Our commitment to an accessible website that meets WCAG 2.1 AA, and how to contact us about accessibility.",
    sections: [
      {
        id: "our-commitment",
        heading: "Our commitment",
        paragraphs: [
          "XYZ Studio is committed to making thexyzstudio.ca accessible to people of all abilities, including people who use screen readers, keyboard navigation, magnification and other assistive technology.",
        ],
      },
      {
        id: "what-we-do",
        heading: "What we do",
        bullets: [
          "Clear headings and page structure.",
          "Text and buttons with sufficient colour contrast.",
          "Every feature usable with a keyboard.",
          "Descriptive labels on forms and buttons.",
          "Text alternatives for meaningful images.",
          "Respect for reduced-motion settings.",
        ],
      },
      {
        id: "standards",
        heading: "Standards",
        paragraphs: [
          "We aim to meet WCAG 2.1 Level AA, the standard referenced by the Accessibility for Ontarians with Disabilities Act (AODA) and the Accessible Canada Act.",
        ],
      },
      {
        id: "known-limitations",
        heading: "Known limitations",
        paragraphs: [
          "Some third-party tools, such as embedded booking calendars, maps or chat, may not fully meet these standards. We're working with providers to improve them. [List any known issues.]",
        ],
      },
      {
        id: "feedback-and-alternative-formats",
        heading: "Feedback and alternative formats",
        paragraphs: [
          "If you have trouble using any part of our site, or need information in another format, contact us at hello@thexyzstudio.ca or [YOUR PHONE]. We aim to respond within two business days.",
        ],
      },
    ],
  },
};
