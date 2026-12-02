import { Suspense } from "react";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CtaBanner } from "@/components/common/CtaBanner";
import { JsonLd } from "@/components/common/JsonLd";
import { PageLoadingShell } from "@/components/common/PageLoadingShell";
import { BlogArticleClient } from "@/components/interactive/BlogArticleClient";
import {
  fetchBlogBySlug,
  getBlogBannerUrl,
  parseBlogData,
} from "@/lib/blog-api";
import { buildMetadata, getBreadcrumbSchema, getFaqSchema } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.metaTitle || `${post.title} | XYZ Studio`,
    description: post.metaDescr || post.shortDesc,
    path: `/blog/${post.blogSlug}`,
    type: "article",
    ogImage: getBlogBannerUrl(post),
  });
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await io();
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) {
    notFound();
  }

  const parsed = parseBlogData(post.blogData);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.blogSlug}` },
        ])}
      />
      {parsed.faqs.length > 0 && <JsonLd data={getFaqSchema(parsed.faqs)} />}
      <BlogArticleClient post={post} />
    </>
  );
}

export default function DynamicBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={<PageLoadingShell />}>
        <BlogDetailContent params={params} />
      </Suspense>
      <CtaBanner
        title="Want a tailored growth plan instead of DIY reading?"
        body="Ask for a free audit of your website, Google Maps presence, social media and ads."
      />
    </>
  );
}
