import { createClient } from '@sanity/client';
import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';
import type { PortableTextBlock } from '@portabletext/react';

export const sanityConfig = {
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || '1qa8sbog',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: true,
};

export const sanityClient = createClient(sanityConfig);

const imageBuilder = createImageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return imageBuilder.image(source);
}

export interface BlogSEO {
  metaTitle?: string;
  metaDescription?: string;
  focusKeyword?: string;
}

export interface UnifiedBlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  imageAlt: string;
  readTime: string;
  body: PortableTextBlock[] | string[];
  seo?: BlogSEO;
  source: 'sanity';
}

interface RawSanityPost {
  slug?: string;
  title?: string;
  excerpt?: string;
  category?: string;
  date?: string;
  author?: string;
  mainImage?: SanityImageSource;
  imageUrl?: string;
  imageAlt?: string;
  readTime?: string;
  bodyText?: string;
  body?: PortableTextBlock[];
  seo?: BlogSEO;
}

const DEFAULT_BLOG_IMAGE =
  'https://images.pexels.com/photos/4456656/pexels-photo-4456656.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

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

const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) ${POST_FIELDS}`;
const SINGLE_POST_QUERY = `*[_type == "post" && slug.current == $slug][0] ${POST_FIELDS}`;

function estimateReadTime(text?: string): string {
  if (!text) return '3 min read';
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function mapSanityPost(raw: RawSanityPost): UnifiedBlogPost | null {
  if (!raw.slug || !raw.title) return null;

  let resolvedImage = raw.imageUrl || DEFAULT_BLOG_IMAGE;
  if (raw.mainImage) {
    try {
      resolvedImage = urlFor(raw.mainImage).width(1200).auto('format').url();
    } catch {
      resolvedImage = raw.imageUrl || DEFAULT_BLOG_IMAGE;
    }
  }

  return {
    slug: raw.slug,
    title: raw.title,
    excerpt: raw.excerpt || 'Read our latest insight on Shamshabad real estate and open plots.',
    category: raw.category || 'Market Insights',
    date: raw.date || new Date().toISOString(),
    author: raw.author || 'Shamshabad Real Estate Team',
    image: resolvedImage,
    imageAlt: raw.imageAlt || `${raw.title} - Shamshabad Real Estate`,
    readTime: raw.readTime || estimateReadTime(raw.bodyText),
    body: Array.isArray(raw.body) ? raw.body : [],
    seo: raw.seo,
    source: 'sanity',
  };
}

async function querySanity<T>(groq: string, params?: Record<string, string>): Promise<T> {
  if (typeof window !== 'undefined') {
    try {
      const url = params?.slug
        ? `/api/blog?slug=${encodeURIComponent(params.slug)}`
        : '/api/blog';
      const resp = await fetch(url);
      if (resp.ok) {
        const json = (await resp.json()) as { result: T };
        return json.result;
      }
    } catch {
      // Fallback to direct Sanity client (e.g., local Vite dev without Vercel functions)
    }
  }

  return sanityClient.fetch<T>(groq, params ?? {});
}

export async function fetchBlogPosts(): Promise<UnifiedBlogPost[]> {
  try {
    const rawPosts = await querySanity<RawSanityPost[]>(POSTS_QUERY);
    return (rawPosts || [])
      .map(mapSanityPost)
      .filter((p): p is UnifiedBlogPost => p !== null);
  } catch (err) {
    console.warn('Could not fetch blog posts from Sanity:', err);
    return [];
  }
}

export async function fetchBlogPostBySlug(
  slug: string,
): Promise<{ post: UnifiedBlogPost | null; related: UnifiedBlogPost[] }> {
  try {
    const [rawPost, allPosts] = await Promise.all([
      querySanity<RawSanityPost | null>(SINGLE_POST_QUERY, { slug }),
      fetchBlogPosts(),
    ]);

    if (rawPost) {
      const mapped = mapSanityPost(rawPost);
      if (mapped) {
        return {
          post: mapped,
          related: allPosts.filter((p) => p.slug !== mapped.slug).slice(0, 3),
        };
      }
    }

    return { post: null, related: [] };
  } catch (err) {
    console.warn('Could not fetch blog post from Sanity:', err);
    return { post: null, related: [] };
  }
}
