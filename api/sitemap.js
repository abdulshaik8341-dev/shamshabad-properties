const BASE_URL = 'https://www.shamshabadrealestate.in';
const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || '1qa8sbog';
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production';

const STATIC_PAGES = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/about', changefreq: 'monthly', priority: '0.8' },
  { path: '/services', changefreq: 'monthly', priority: '0.8' },
  { path: '/ventures', changefreq: 'weekly', priority: '0.9' },
  { path: '/blog', changefreq: 'daily', priority: '0.9' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
];

const VENTURE_SLUGS = [
  'moghul-gardens',
  'amity-park',
  'grand-ville',
  'park-city',
  'north-east-fly-city',
  'madhupala-estates',
  'rk-township',
  'sawera-mooncity',
  'green-city',
  'gpr-millinium-medows',
  'indica-homes',
];

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function fetchSanityPosts() {
  const query = encodeURIComponent(
    '*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) { "slug": slug.current, "lastmod": coalesce(_updatedAt, publishedAt, _createdAt) }',
  );
  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?query=${query}`;

  try {
    const response = await fetch(url);
    if (!response.ok) return [];
    const data = await response.json();
    return Array.isArray(data?.result) ? data.result : [];
  } catch {
    return [];
  }
}

export default async function handler(req, res) {
  const posts = await fetchSanityPosts();

  const urls = [
    ...STATIC_PAGES.map(
      (p) => `  <url>
    <loc>${BASE_URL}${p.path}</loc>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`,
    ),
    ...VENTURE_SLUGS.map(
      (slug) => `  <url>
    <loc>${BASE_URL}/ventures/${escapeXml(slug)}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ),
    ...posts
      .filter((p) => p?.slug)
      .map((p) => {
        const lastmodTag = p.lastmod
          ? `\n    <lastmod>${escapeXml(new Date(p.lastmod).toISOString().split('T')[0])}</lastmod>`
          : '';
        return `  <url>
    <loc>${BASE_URL}/blog/${escapeXml(encodeURIComponent(p.slug))}</loc>${lastmodTag}
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
      }),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=60');
  res.status(200).send(xml);
}
