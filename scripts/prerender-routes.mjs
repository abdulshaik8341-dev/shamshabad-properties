import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const esbuild = require('esbuild');

const BASE_URL = 'https://www.shamshabadrealestate.in';
const distDir = path.resolve('dist');
const templateHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Compile src/data/ventures.ts to a temporary CJS module so we can read exact venture data
const tempVenturesFile = path.join(distDir, '_ventures_tmp.cjs');
esbuild.buildSync({
  entryPoints: [path.resolve('src/data/ventures.ts')],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: tempVenturesFile,
});

const { ventures } = require(tempVenturesFile);
fs.unlinkSync(tempVenturesFile);

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml({ route, title, description, keywords, ogImage, bodyHtml }) {
  const canonical = `${BASE_URL}${route === '/' ? '/' : route}`;
  const fullOgImage = ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage}`;

  let html = templateHtml;

  // Replace title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);

  // Replace canonical
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
  );

  // Replace description
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );

  // Replace keywords
  if (keywords) {
    html = html.replace(
      /<meta name="keywords" content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(keywords)}" />`,
    );
  }

  // Replace OG and Twitter tags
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
    `<meta property="og:image" content="${escapeHtml(fullOgImage)}" />`,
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
    `<meta name="twitter:image" content="${escapeHtml(fullOgImage)}" />`,
  );

  // Replace body inside <div id="root">...</body>
  html = html.replace(
    /<div id="root">[\s\S]*?<\/body>/i,
    `<div id="root"><div id="seo-fallback">${bodyHtml}</div></div>\n  </body>`,
  );

  const outDir = path.join(distDir, route.replace(/^\//, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

const navHtml = `
<header>
  <nav aria-label="Primary navigation">
    <a href="/">Home</a>
    <a href="/about">About Us</a>
    <a href="/services">Services</a>
    <a href="/ventures">Ventures</a>
    <a href="/blog">Blog</a>
    <a href="/contact">Contact</a>
  </nav>
</header>`;

const footerHtml = `
<footer>
  <p>Shamshabad Real Estate — Shamshabad, Hyderabad, Telangana, India. Phone: +91 99082 24832.</p>
</footer>`;

// 1. Static pages
const staticRoutes = [
  {
    route: '/about',
    title: 'About Us | Shamshabad Real Estate',
    description:
      'Learn about Shamshabad Real Estate — your trusted partner for HMDA & DTCP approved open plots, legal transparency, and high-growth land investments in South Hyderabad.',
    keywords: 'Shamshabad Real Estate, about us, trusted real estate Hyderabad, open plots Shamshabad',
    ogImage: '/park-city-1.jpg',
    bodyHtml: `${navHtml}
      <main>
        <section>
          <h1>About Shamshabad Real Estate</h1>
          <p>Shamshabad Real Estate is a dedicated plotted-development advisory serving homebuyers, families, and NRI investors across Shamshabad and South Hyderabad. With 11 HMDA and DTCP approved ventures, we focus on clear titles, transparent pricing, and ready-to-build infrastructure.</p>
          <p>Explore our <a href="/ventures">open plot ventures</a>, view our <a href="/services">real estate services</a>, or <a href="/contact">contact our team</a> at +91 99082 24832.</p>
        </section>
      </main>
      ${footerHtml}`,
  },
  {
    route: '/services',
    title: 'Real Estate Services in Shamshabad | Plot Sales, Legal & Registration',
    description:
      'End-to-end real estate services in Shamshabad: HMDA & DTCP open residential plots, agricultural land, legal title verification, bank loan assistance, NRI support, and property registration.',
    keywords: 'Shamshabad real estate services, legal verification, home loan plots, NRI property investment Hyderabad',
    ogImage: '/main-service-plots.jpg',
    bodyHtml: `${navHtml}
      <main>
        <section>
          <h1>Real Estate Services in Shamshabad &amp; South Hyderabad</h1>
          <p>From finding the right HMDA or DTCP approved residential plot to completing registration, Shamshabad Real Estate supports you at every step.</p>
          <ul>
            <li><strong>Open Residential Plots &amp; Villa Plots:</strong> Clear-title gated layouts with black-top roads, underground drainage, and parks.</li>
            <li><strong>Legal Verification &amp; Documentation:</strong> Complete title, link document, and encumbrance checks before you book.</li>
            <li><strong>Bank Loan &amp; Registration Assistance:</strong> Fast home/plot loan coordination and hassle-free sub-registrar execution.</li>
            <li><strong>NRI Property &amp; Free Site Visits:</strong> Video walkthroughs, power-of-attorney guidance, and complimentary site tours.</li>
          </ul>
          <p>Browse our <a href="/ventures">11 ventures</a> or <a href="/contact">schedule a free site visit</a>.</p>
        </section>
      </main>
      ${footerHtml}`,
  },
  {
    route: '/ventures',
    title: 'Plots for Sale in Shamshabad | HMDA & DTCP Open Plots | Shamshabad Real Estate',
    description:
      'Browse 11 HMDA & DTCP approved open plots for sale in Shamshabad, Hyderabad. Compare plot sizes (150–500 sq. yds), gated villa plots, amenities, and Shamshabad land rates.',
    keywords: 'plots for sale in Shamshabad, open plots in Shamshabad, HMDA plots, DTCP plots, villa plots Shamshabad, Shamshabad land rates',
    ogImage: '/grand-ville-thumbnail.webp',
    bodyHtml: `${navHtml}
      <main>
        <section>
          <h1>Plots for Sale in Shamshabad — 11 HMDA &amp; DTCP Approved Ventures</h1>
          <p>Compare our 11 HMDA and DTCP approved residential plotting layouts, open plots, and villa plots across Shamshabad, Gandiguda, Tukkuguda, and Maheshwaram.</p>
          <ul>
            ${ventures
              .map(
                (v) =>
                  `<li><a href="/ventures/${escapeHtml(v.slug)}">${escapeHtml(v.name)}</a> — ${escapeHtml(v.approval)} | ${escapeHtml(v.location)} | ${escapeHtml(v.plotSizes)} (${escapeHtml(v.totalPlots)})</li>`,
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Guide to Open Plots &amp; Land Rates in Shamshabad</h2>
          <p>Every layout carries verified HMDA or DTCP approval, clear marketable title, black-top roads, underground drainage, and 24/7 gated security near Rajiv Gandhi International Airport, ORR, and Pharma City.</p>
        </section>
      </main>
      ${footerHtml}`,
  },
  {
    route: '/blog',
    title: 'Real Estate Blog | Shamshabad Open Plots & Market Insights',
    description:
      'Read the latest news, investment tips, Shamshabad land rates, and HMDA/DTCP buying guides from Shamshabad Real Estate.',
    keywords: 'Shamshabad real estate blog, Shamshabad land rates 2026, HMDA vs DTCP plots Hyderabad',
    ogImage: '/location-airport.jpg',
    bodyHtml: `${navHtml}
      <main>
        <section>
          <h1>Real Estate Insights for Shamshabad</h1>
          <p>Market trends, buying guides, infrastructure updates on RGIA Airport, Outer Ring Road, Pharma City, and Regional Ring Road, and investment tips for South Hyderabad.</p>
          <p>Explore our <a href="/ventures">active plotting ventures</a> or <a href="/contact">contact our advisors</a>.</p>
        </section>
      </main>
      ${footerHtml}`,
  },
  {
    route: '/contact',
    title: 'Contact Us | Book a Free Site Visit | Shamshabad Real Estate',
    description:
      'Contact Shamshabad Real Estate (+91 99082 24832) to schedule a free site visit, check Shamshabad plot prices, or verify HMDA & DTCP layout documents.',
    keywords: 'contact Shamshabad Real Estate, free site visit Shamshabad plots, Shamshabad plot price',
    ogImage: '/park-city-1.jpg',
    bodyHtml: `${navHtml}
      <main>
        <section>
          <h1>Contact Shamshabad Real Estate</h1>
          <p>Schedule a complimentary site visit to any of our 11 HMDA &amp; DTCP approved ventures in Shamshabad, Hyderabad.</p>
          <p>Phone: +91 99082 24832 | Hours: Monday – Sunday, 09:00 AM – 06:00 PM | Location: Shamshabad, Telangana, India.</p>
        </section>
      </main>
      ${footerHtml}`,
  },
];

for (const page of staticRoutes) {
  buildRouteHtml(page);
}

// 2. Dynamic venture pages
for (const v of ventures) {
  buildRouteHtml({
    route: `/ventures/${v.slug}`,
    title: `${v.name} | ${v.approval} Plots in ${v.location} | Shamshabad Real Estate`,
    description: `${v.name} in ${v.location} — ${v.approval} residential open plots (${v.plotSizes}, ${v.totalPlots}). ${v.tagline}.`,
    keywords:
      v.seoKeywords ||
      `${v.name}, ${v.name} layout, plots in ${v.location}, ${v.approval} plots Shamshabad, open plots for sale in Shamshabad`,
    ogImage: v.image,
    bodyHtml: `${navHtml}
      <main>
        <section>
          <h1>${escapeHtml(v.name)} — ${escapeHtml(v.approval)} Plots in ${escapeHtml(v.location)}</h1>
          <p>${escapeHtml(v.tagline)}</p>
          <p><strong>Plot Sizes:</strong> ${escapeHtml(v.plotSizes)} | <strong>Total Plots:</strong> ${escapeHtml(v.totalPlots)} | <strong>Status:</strong> ${escapeHtml(v.status)}</p>
          ${(v.about || []).map((p) => `<p>${escapeHtml(p)}</p>`).join('\n          ')}
          <h2>Project Highlights &amp; Amenities</h2>
          <ul>
            ${[...(v.highlights || []), ...(v.amenities || [])]
              .map((item) => `<li>${escapeHtml(item)}</li>`)
              .join('\n            ')}
          </ul>
          <h2>Location Advantages</h2>
          <ul>
            ${(v.locationAdvantages || [])
              .map((item) => `<li>${escapeHtml(item)}</li>`)
              .join('\n            ')}
          </ul>
          <p><a href="/contact">Book a free site visit for ${escapeHtml(v.name)}</a> or <a href="/ventures">view all 11 Shamshabad ventures</a>.</p>
        </section>
      </main>
      ${footerHtml}`,
  });
}

console.log(`Prerendered ${staticRoutes.length + ventures.length} routes into dist/`);
