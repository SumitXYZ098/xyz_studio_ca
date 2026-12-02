export interface StrapiBlogListItem {
  id: number;
  title: string;
  shortDesc: string;
  BlogDate: string;
  blogSlug: string;
  bannerUrl?: string | null;
}

export interface StrapiPagination {
  page: number;
  pageSize: number;
  pageCount: number;
  total: number;
}

export interface StrapiBlogListResponse {
  data: StrapiBlogListItem[];
  meta: {
    pagination: StrapiPagination;
  };
}

export interface StrapiBannerFormat {
  url: string;
  width?: number;
  height?: number;
}

export interface StrapiBanner {
  id: number;
  url: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number;
  height?: number;
  formats?: {
    large?: StrapiBannerFormat;
    medium?: StrapiBannerFormat;
    small?: StrapiBannerFormat;
    thumbnail?: StrapiBannerFormat;
  };
}

export interface StrapiBlogDetail {
  id: number;
  blogData: string;
  title: string;
  shortDesc: string;
  metaDescr?: string;
  metaTitle?: string;
  BlogDate?: string;
  blogSlug: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  banner?: StrapiBanner | null;
  bannerUrl?: string | null;
}

export interface ParsedBlogFaq {
  q: string;
  a: string;
}

export interface ParsedBlogTocItem {
  id: string;
  label: string;
}

export interface ParsedBlogContent {
  contentHtml: string;
  faqs: ParsedBlogFaq[];
  toc: ParsedBlogTocItem[];
  readMinutes: number;
}

const DEFAULT_PAGINATION: StrapiPagination = {
  page: 1,
  pageSize: 10,
  pageCount: 1,
  total: 0,
};

function getBackendBaseUrl(): string {
  return (process.env.NEXT_BACKEND_URL || "").trim().replace(/\/+$/, "");
}

export function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : "";
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const n = parseInt(hex, 16);
      return Number.isFinite(n) ? String.fromCharCode(n) : "";
    });
}

function stripHtmlTags(input: string): string {
  return decodeHtmlEntities(input.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractFaqsFromJsonLdObject(
  node: unknown,
  out: ParsedBlogFaq[]
): void {
  if (!node || typeof node !== "object") return;

  if (Array.isArray(node)) {
    for (const item of node) {
      extractFaqsFromJsonLdObject(item, out);
    }
    return;
  }

  const record = node as Record<string, unknown>;
  if (Array.isArray(record["@graph"])) {
    extractFaqsFromJsonLdObject(record["@graph"], out);
  }

  const typeVal = record["@type"];
  const isFaqPage =
    typeVal === "FAQPage" ||
    (Array.isArray(typeVal) && typeVal.includes("FAQPage"));

  if (isFaqPage && Array.isArray(record.mainEntity)) {
    for (const entry of record.mainEntity) {
      if (!entry || typeof entry !== "object") continue;
      const qObj = entry as Record<string, unknown>;
      const qRaw = typeof qObj.name === "string" ? qObj.name : "";
      let aRaw = "";

      const accepted = qObj.acceptedAnswer;
      if (typeof accepted === "string") {
        aRaw = accepted;
      } else if (Array.isArray(accepted) && accepted[0] && typeof accepted[0] === "object") {
        const first = accepted[0] as Record<string, unknown>;
        if (typeof first.text === "string") aRaw = first.text;
      } else if (accepted && typeof accepted === "object") {
        const aObj = accepted as Record<string, unknown>;
        if (typeof aObj.text === "string") aRaw = aObj.text;
      }

      const q = stripHtmlTags(qRaw);
      const a = stripHtmlTags(aRaw);
      if (q && a) {
        out.push({ q, a });
      }
    }
  }
}

function parseJsonLdScriptBody(rawScriptInner: string): ParsedBlogFaq[] {
  const withNewlines = rawScriptInner
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>\s*<p[^>]*>/gi, "\n")
    .replace(/<[^>]*>/g, "");

  const decoded = decodeHtmlEntities(withNewlines)
    .replace(/\u00A0/g, " ")
    .trim();

  if (!decoded) return [];

  try {
    const parsed: unknown = JSON.parse(decoded);
    const faqs: ParsedBlogFaq[] = [];
    extractFaqsFromJsonLdObject(parsed, faqs);
    return faqs;
  } catch {
    // Fallback if stray characters surround the JSON object/array
    const firstBrace = decoded.indexOf("{");
    const lastBrace = decoded.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        const parsed: unknown = JSON.parse(decoded.slice(firstBrace, lastBrace + 1));
        const faqs: ParsedBlogFaq[] = [];
        extractFaqsFromJsonLdObject(parsed, faqs);
        return faqs;
      } catch {
        return [];
      }
    }
    return [];
  }
}

function slugifyHeading(text: string, usedIds: Set<string>, index: number): string {
  const base =
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `section-${index + 1}`;
  let candidate = base;
  let counter = 2;
  while (usedIds.has(candidate)) {
    candidate = `${base}-${counter++}`;
  }
  usedIds.add(candidate);
  return candidate;
}

function sanitizeArticleHtml(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1=$2#$2');
}

export function parseBlogData(rawBlogData: string): ParsedBlogContent {
  const faqs: ParsedBlogFaq[] = [];
  let html = rawBlogData || "";

  // 1) Extract HTML-encoded <script type="application/ld+json">...</script> (often wrapped in <p>...</p> by CKEditor/Strapi)
  const encodedScriptInParagraphRegex =
    /<p[^>]*>(?:\s|<br\s*\/?>|&nbsp;)*&lt;script\b[^&]*type\s*=\s*(?:&quot;|["'])?application\/ld\+json(?:&quot;|["'])?[^&]*&gt;([\s\S]*?)&lt;\/script&gt;(?:\s|<br\s*\/?>|&nbsp;)*<\/p>/gi;

  html = html.replace(encodedScriptInParagraphRegex, (_, inner: string) => {
    faqs.push(...parseJsonLdScriptBody(inner));
    return "";
  });

  // 2) Extract HTML-encoded <script type="application/ld+json">...</script> even if not inside <p>
  const encodedScriptRegex =
    /&lt;script\b[^&]*type\s*=\s*(?:&quot;|["'])?application\/ld\+json(?:&quot;|["'])?[^&]*&gt;([\s\S]*?)&lt;\/script&gt;/gi;

  html = html.replace(encodedScriptRegex, (_, inner: string) => {
    faqs.push(...parseJsonLdScriptBody(inner));
    return "";
  });

  // 3) Extract raw <script type="application/ld+json">...</script>
  const rawScriptRegex =
    /<script\b[^>]*type\s*=\s*["']application\/ld\+json[^"']*["'][^>]*>([\s\S]*?)<\/script>/gi;

  html = html.replace(rawScriptRegex, (_, inner: string) => {
    faqs.push(...parseJsonLdScriptBody(inner));
    return "";
  });

  // Remove trailing/empty spacer paragraphs left behind by Strapi rich text
  html = html.replace(/(?:\s*<p[^>]*>(?:\s|&nbsp;|<br\s*\/?>)*<\/p>\s*)+$/gi, "");

  // Sanitize remaining HTML
  html = sanitizeArticleHtml(html);

  // Extract TOC from <h2> elements and inject unique id attributes
  const toc: ParsedBlogTocItem[] = [];
  const usedIds = new Set<string>(["faq"]);
  let h2Index = 0;

  html = html.replace(
    /<h2([^>]*)>([\s\S]*?)<\/h2>/gi,
    (fullMatch, attrs: string, innerHtml: string) => {
      const label = stripHtmlTags(innerHtml);
      if (!label) return fullMatch;

      const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      const id = existingIdMatch
        ? existingIdMatch[1]
        : slugifyHeading(label, usedIds, h2Index++);

      if (existingIdMatch) {
        usedIds.add(id);
      }

      toc.push({ id, label });
      if (existingIdMatch) {
        return `<h2${attrs}>${innerHtml}</h2>`;
      }
      return `<h2${attrs} id="${id}">${innerHtml}</h2>`;
    }
  );

  // Deduplicate extracted FAQs by question text
  const seenQuestions = new Set<string>();
  const uniqueFaqs = faqs.filter((item) => {
    const key = item.q.toLowerCase();
    if (seenQuestions.has(key)) return false;
    seenQuestions.add(key);
    return true;
  });

  if (uniqueFaqs.length > 0) {
    toc.push({ id: "faq", label: "FAQ" });
  }

  const plainWords = stripHtmlTags(html).split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.ceil(plainWords / 200));

  return {
    contentHtml: html.trim(),
    faqs: uniqueFaqs,
    toc,
    readMinutes,
  };
}

export function formatBlogDate(dateStr?: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function getBlogBannerUrl(
  post: Pick<StrapiBlogDetail, "banner" | "bannerUrl">,
  fallback = "/assets/blog/local-seo.jpg"
): string {
  return (
    post.banner?.formats?.large?.url ||
    post.banner?.formats?.medium?.url ||
    post.banner?.url ||
    post.bannerUrl ||
    fallback
  );
}

export async function fetchBlogList(
  page = 1,
  pageSize = 10
): Promise<StrapiBlogListResponse> {
  const baseUrl = getBackendBaseUrl();
  if (!baseUrl) {
    return { data: [], meta: { pagination: DEFAULT_PAGINATION } };
  }

  const url = `${baseUrl}/api/add-blogs-ca?populate=*&sort=id:desc&pagination[page]=${encodeURIComponent(String(page))}&pagination[pageSize]=${encodeURIComponent(String(pageSize))}`;

  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      console.error(`Blog list fetch failed with HTTP ${res.status}`);
      return { data: [], meta: { pagination: DEFAULT_PAGINATION } };
    }

    const json = (await res.json()) as Partial<StrapiBlogListResponse>;
    return {
      data: Array.isArray(json.data) ? json.data : [],
      meta: {
        pagination: json.meta?.pagination ?? DEFAULT_PAGINATION,
      },
    };
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "digest" in err &&
      (err as { digest?: string }).digest === "HANGING_PROMISE_REJECTION"
    ) {
      throw err;
    }
    console.error("Blog list fetch error:", err);
    return { data: [], meta: { pagination: DEFAULT_PAGINATION } };
  }
}

export async function fetchBlogBySlug(
  slug: string
): Promise<StrapiBlogDetail | null> {
  const baseUrl = getBackendBaseUrl();
  const cleanSlug = slug.trim();
  if (!baseUrl || !cleanSlug) return null;

  const url = `${baseUrl}/api/find-ca-blog-by-slug/${encodeURIComponent(cleanSlug)}`;

  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (res.status === 404) return null;
    if (!res.ok) {
      console.error(`Blog detail fetch failed (${res.status}) for ${cleanSlug}`);
      return null;
    }

    const json = (await res.json()) as
      | StrapiBlogDetail
      | { data?: StrapiBlogDetail | null };

    const item =
      json && typeof json === "object" && "data" in json
        ? json.data ?? null
        : (json as StrapiBlogDetail);

    if (!item || typeof item !== "object" || !item.blogSlug) {
      return null;
    }
    return item;
  } catch (err) {
    if (
      err &&
      typeof err === "object" &&
      "digest" in err &&
      (err as { digest?: string }).digest === "HANGING_PROMISE_REJECTION"
    ) {
      throw err;
    }
    console.error(`Blog detail fetch error for ${cleanSlug}:`, err);
    return null;
  }
}
