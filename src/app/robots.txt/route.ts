export async function GET() {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
  
  const content = `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /api
Disallow: /messages
Disallow: /payments
Disallow: /admin

Sitemap: ${baseUrl}/sitemap.xml`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
