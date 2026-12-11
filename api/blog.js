const SANITY_PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || '1qa8sbog';
const SANITY_DATASET = process.env.VITE_SANITY_DATASET || 'production';

const POST_FIELDS = `{
  "slug": slug.current,
  title,
  "excerpt": coalesce(excerpt, pt::text(body[0..0]), ""),
  "category": coalesce(category, categories[0]->title, "Market Insights"),
  "date": coalesce(publishedAt, _createdAt),
  "author": coalesce(author->name, author, "Shamshabad Real Estate Team"),
  mainImage,
  "imageUrl": coalesce(mainImage.asset->url, image.asset->url),
  "imageAlt": mainImage.alt,
  readTime,
  "bodyText": pt::text(body),
  body,
  seo {
    metaTitle,
    metaDescription,
    focusKeyword
  }
}`;

export default async function handler(req, res) {
  const slug = typeof req.query?.slug === 'string' ? req.query.slug : '';

  const groq = slug
    ? `*[_type == "post" && slug.current == $slug][0] ${POST_FIELDS}`
    : `*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) ${POST_FIELDS}`;

  const params = new URLSearchParams({ query: groq });
  if (slug) {
    params.set('$slug', JSON.stringify(slug));
  }

  const url = `https://${SANITY_PROJECT_ID}.api.sanity.io/v2024-01-01/data/query/${SANITY_DATASET}?${params.toString()}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const text = await response.text();
      res.status(response.status).json({ error: text });
      return;
    }

    const data = await response.json();
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).json({ result: data?.result ?? (slug ? null : []) });
  } catch (err) {
    res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to fetch posts' });
  }
}
