import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { fetchBlogList } from "@/lib/blog-api";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const pageRaw = Number(searchParams.get("page") || "1");
  const pageSizeRaw = Number(searchParams.get("pageSize") || "10");

  const page = Number.isFinite(pageRaw) && pageRaw >= 1 ? Math.floor(pageRaw) : 1;
  const pageSize =
    Number.isFinite(pageSizeRaw) && pageSizeRaw >= 1 && pageSizeRaw <= 50
      ? Math.floor(pageSizeRaw)
      : 10;

  const result = await fetchBlogList(page, pageSize);
  return NextResponse.json(result, { status: 200 });
}
