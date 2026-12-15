import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'https://www.shamshabadrealestate.in';
const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || '1qa8sbog';
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production';
const FALLBACK_IMAGE = `${BASE_URL}/park-city-1.jpg`;

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function getTemplateHtml() {
  const localPath = path.join(process.cwd(), 'dist', 'index.html');
  if (fs.existsSync(localPath)) {
    return fs.readFileSync(localPath, 'utf8');
  }
  const resp = await fetch(`${BASE_URL}/index.html`);
  return resp.text();
}

async function fetchPostMeta(slug) {
  const groq = `*[_type == "post" && slug.current == $slug][0] {
    "slug": slug.current,
    title,
    "excerpt": coalesce(excerpt, pt::text(body[0..0]), ""),
    "category": coalesce(category, categories[0]->title, "Market Insights"),
    "author": coalesce(author->name, author, "Shamshabad Real Estate Team"),
    "date": coalesce(publishedAt, _createdAt),
    "imageUrl": coalesce(mainImage.asset->url, image.asset->url),
    "imageAlt": mainImage.alt,
    seo {
      metaTitle,
      metaDescription,
      focusKeyword
    }
  }`;

  const params = new URLSearchParams({
    query: groq,
    $slug: JSON.stringify(slug),
  });

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?${params.toString()}`;
  const resp = await fetch(url);
  if (!resp.ok) return null;
  const data = await resp.json();
  return data?.result || null;
}

function buildSocialImageUrl(rawUrl) {
  if (!rawUrl) return FALLBACK_IMAGE;
  if (rawUrl.includes('cdn.sanity.io/images/')) {
    const sep = rawUrl.includes('?') ? '&' : '?';
    // Force JPEG 1200x630 so WhatsApp / Facebook / X always render the preview cleanly
    return `${rawUrl}${sep}w=1200&h=630&fit=crop&fm=jpg&q=85`;
  }
  return rawUrl;
}

export default async function handler(req, res) {
  const slug = typeof req.query?.slug === 'string' ? req.query.slug : '';

  try {
    const [template, post] = await Promise.all([
      getTemplateHtml(),
      slug ? fetchPostMeta(slug) : Promise.resolve(null),
    ]);

    let html = template;

    if (post) {
      const canonical = `${BASE_URL}/blog/${post.slug}`;
      const title = post.seo?.metaTitle || `${post.title} | Shamshabad Real Estate Blog`;
      const description =
        post.seo?.metaDescription ||
        post.excerpt ||
        'Read the latest Shamshabad real estate insights and plot buying guides.';
      const imageUrl = buildSocialImageUrl(post.imageUrl);
      const imageAlt = post.imageAlt || post.title;

      html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
      html = html.replace(
        /<link rel="canonical" href="[^"]*"\s*\/?>/i,
        `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
      );
      html = html.replace(
        /<meta name="description" content="[^"]*"\s*\/?>/i,
        `<meta name="description" content="${escapeHtml(description)}" />`,
      );
      if (post.seo?.focusKeyword) {
        html = html.replace(
          /<meta name="keywords" content="[^"]*"\s*\/?>/i,
          `<meta name="keywords" content="${escapeHtml(post.seo.focusKeyword)}" />`,
        );
      }
      html = html.replace(
        /<meta property="og:type" content="[^"]*"\s*\/?>/i,
        `<meta property="og:type" content="article" />`,
      );
      html = html.replace(
        /<meta property="og:url" content="[^"]*"\s*\/?>/i,
        `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
      );
      html = html.replace(
        /<meta property="og:title" content="[^"]*"\s*\/?>/i,
        `<meta property="og:title" content="${escapeHtml(title)}" />`,
      );
      html = html.replace(
        /<meta property="og:description" content="[^"]*"\s*\/?>/i,
        `<meta property="og:description" content="${escapeHtml(description)}" />`,
      );
      html = html.replace(
        /<meta property="og:image" content="[^"]*"\s*\/?>/i,
        `<meta property="og:image" content="${escapeHtml(imageUrl)}" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />\n    <meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
      );
      html = html.replace(
        /<meta name="twitter:title" content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
      );
      html = html.replace(
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
      );
      html = html.replace(
        /<meta name="twitter:image" content="[^"]*"\s*\/?>/i,
        `<meta name="twitter:image" content="${escapeHtml(imageUrl)}" />`,
      );

      const fallbackHtml = `<main><article><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(description)}</p><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(imageAlt)}" /><p><a href="/blog">Back to Shamshabad Real Estate Blog</a> | <a href="/ventures">Explore Ventures</a></p></article></main>`;
      html = html.replace(
        /<div id="root">[\s\S]*?<\/body>/i,
        `<div id="root"><div id="seo-fallback">${fallbackHtml}</div></div>\n  </body>`,
      );
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).send(html);
  } catch (err) {
    res.status(500).send('Error loading blog post');
  }
}
