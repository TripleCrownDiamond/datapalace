import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const SOURCE_URL =
  'https://datapalace.com/wp-json/wp/v2/pages?per_page=100&_fields=id,slug,title,link,excerpt,content';

const MAIN_SLUGS = ['home', 'services', 'industries', 'about-us', 'contact'];
const EXCLUDED_SLUGS = new Set(['404-2', 'legal-notice', 'privacy-policy', 'blog']);

const ENTITY_MAP = {
  '&amp;': '&',
  '&quot;': '"',
  '&#039;': "'",
  '&apos;': "'",
  '&rsquo;': "'",
  '&lsquo;': "'",
  '&ldquo;': '"',
  '&rdquo;': '"',
  '&ndash;': '-',
  '&mdash;': '-',
  '&hellip;': '...',
  '&nbsp;': ' ',
  '&lt;': '<',
  '&gt;': '>',
};

const MOJIBAKE_MAP = {
  '’': "'",
  '‘': "'",
  '“': '"',
  '”': '"',
  '—': '-',
  '–': '-',
  '•': '-',
  'é': 'e',
  'è': 'e',
  '� ': 'a',
};

const decodeHtml = (input = '') => {
  return input
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([\da-fA-F]+);/g, (_, code) => String.fromCharCode(parseInt(code, 16)))
    .replace(/&(amp|quot|apos|rsquo|lsquo|ldquo|rdquo|ndash|mdash|hellip|nbsp|lt|gt);/g, (entity) => {
      return ENTITY_MAP[entity] ?? entity;
    });
};

const normalizeText = (input = '') => {
  let output = input;

  for (const [bad, good] of Object.entries(MOJIBAKE_MAP)) {
    output = output.split(bad).join(good);
  }

  return output.replace(/\s+/g, ' ').trim();
};

const stripHtml = (input = '') => {
  return normalizeText(
    decodeHtml(
      input
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim(),
    ),
  );
};

const clip = (input = '', max = 320) => {
  if (!input) return '';
  if (input.length <= max) return input;
  return `${input.slice(0, max - 1).trimEnd()}...`;
};

const extractListItems = (html = '') => {
  const matches = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)];
  const clean = matches
    .map((match) => stripHtml(match[1]))
    .map((item) => item.replace(/\s+/g, ' ').trim())
    .filter((item) => item && item.length <= 90);

  return [...new Set(clean)].slice(0, 24);
};

const buildPage = (entry) => {
  const title = stripHtml(entry?.title?.rendered ?? '');
  const excerpt = stripHtml(entry?.excerpt?.rendered ?? '');
  const body = stripHtml(entry?.content?.rendered ?? '');
  const listItems = extractListItems(entry?.content?.rendered ?? '');

  const sentences = body
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter((item) => item.length > 20)
    .slice(0, 4);

  return {
    slug: entry.slug,
    title,
    link: entry.link,
    excerpt: clip(excerpt || body, 220),
    summary: clip(body, 520),
    highlights: sentences,
    listItems,
  };
};

const parseContact = (contactPage) => {
  if (!contactPage) return { email: '', phone: '', address: '' };

  const text = `${contactPage.summary} ${contactPage.excerpt}`;
  const email = (text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i) || [''])[0];
  const phone = (text.match(/\+?\d[\d\s().-]{7,}\d/) || [''])[0];

  const addressCandidate = contactPage.listItems.find(
    (item) => !item.includes('@') && !item.match(/\+?\d[\d\s().-]{7,}\d/),
  );

  return {
    email,
    phone,
    address: addressCandidate || '7534 Wheeler drive, Orland Park, Illinois 60462',
  };
};

const run = async () => {
  const response = await fetch(SOURCE_URL, {
    headers: {
      'User-Agent': 'datapalace-laravel-react-bootstrap/1.0',
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`Datapalace scrape failed: ${response.status} ${response.statusText}`);
  }

  const rawPages = await response.json();
  const pages = rawPages.map(buildPage);

  const pageBySlug = Object.fromEntries(pages.map((page) => [page.slug, page]));
  const corePages = Object.fromEntries(
    MAIN_SLUGS.filter((slug) => pageBySlug[slug]).map((slug) => [slug, pageBySlug[slug]]),
  );

  const servicePages = pages
    .filter((page) => !MAIN_SLUGS.includes(page.slug) && !EXCLUDED_SLUGS.has(page.slug))
    .sort((a, b) => a.title.localeCompare(b.title));

  const industries = [
    'General Business',
    'iGaming & Video Games',
    'Automotive',
    'Telecommunications',
    'Media & Entertainment',
    'Tourism',
    'Technical',
    'Finance & Banking',
    'Engineering',
    'Software & IT',
    'Education & E-learning',
    'Electronics & Home Appliance',
    'Hotel & Hospitality',
    'Medical & Healthcare',
    'Cosmetics & Beauty',
    'Marketing & Advertising',
    'Food & Catering',
    'Industrial Manufacturing',
  ];

  const payload = {
    generatedAt: new Date().toISOString(),
    source: 'https://datapalace.com (WordPress API)',
    brand: {
      name: 'DataPalace',
      tagline: corePages['home']?.excerpt || 'Language services for companies ready to grow beyond borders.',
    },
    navigation: [
      { label: 'Home', path: '/' },
      { label: 'Services', path: '/services' },
      { label: 'Industries', path: '/industries' },
      { label: 'About', path: '/about-us' },
      { label: 'Contact', path: '/contact' },
    ],
    pages: corePages,
    servicePages,
    industries,
    contact: parseContact(corePages['contact']),
  };

  const outputPath = resolve('storage/app/datapalace-content.json');
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

  process.stdout.write(`Scraped ${pages.length} pages and ${servicePages.length} service pages.\n`);
  process.stdout.write(`Output: ${outputPath}\n`);
};

run().catch((error) => {
  process.stderr.write(`${error.message}\n`);
  process.exitCode = 1;
});
