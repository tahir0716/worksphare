import { NextResponse } from 'next/server';

export async function GET() {
  // Sitemap generation stubbed out during Supabase migration
  return new NextResponse(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://worksphere.com/</loc></url>
</urlset>`, {
    headers: { 'Content-Type': 'application/xml' }
  });
}
