import { Suspense } from "react";
import { io } from "next/cache";
import { buildMetadata, getBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/common/JsonLd";
import { CtaBanner } from "@/components/common/CtaBanner";
import { PageLoadingShell } from "@/components/common/PageLoadingShell";
import { BlogIndexClient } from "@/components/interactive/BlogIndexClient";
import { fetchBlogList } from "@/lib/blog-api";

export const metadata = buildMetadata({
  title: "Blog & Digital Marketing Guides | XYZ Studio",
  description:
    "Plain-English guides on web development pricing, local SEO, ChatGPT/GEO recommendations, social media and paid ads for Canadian businesses.",
  path: "/blog",
  ogImage: "https://thexyzstudio.ca/assets/og/Blog.jpg",
});

async function BlogListLoader() {
  await io();
  const initialList = await fetchBlogList(1, 10);
  return (
    <BlogIndexClient
      initialPosts={initialList.data}
      initialPagination={initialList.meta.pagination}
    />
  );
}

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <Suspense fallback={<PageLoadingShell />}>
        <BlogListLoader />
      </Suspense>
      <CtaBanner
        title="Want a tailored growth plan instead of DIY reading?"
        body="Ask for a free audit of your website, Google Maps presence, social media and ads."
      />
    </>
  );
}
