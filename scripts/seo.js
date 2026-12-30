// Writes robots.txt and sitemap.xml before each production build.
import { writeFileSync, rmSync, existsSync, readFileSync } from 'node:fs';

function fromEnvFile(name) {
  for (const file of ['.env.production.local', '.env.local', '.env.production', '.env']) {
    if (!existsSync(file)) continue;
    const line = readFileSync(file, 'utf8').split('\n').find((l) => l.startsWith(`${name}=`));
    if (line) return line.slice(name.length + 1).trim().replace(/^["']|["']$/g, '');
  }
  return '';
}

const site = (process.env.VITE_SITE_URL || fromEnvFile('VITE_SITE_URL')).replace(/\/$/, '');
const robots = ['User-agent: *', 'Allow: /'];

if (site) {
  const paths = ['/', '/about', '/services', '/industries', '/portfolio', '/careers', '/contact'];
  const urls = paths.map((p) => `  <url><loc>${site}${p}</loc></url>`).join('\n');
  writeFileSync(
    'public/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots.push(`Sitemap: ${site}/sitemap.xml`);
} else {
  rmSync('public/sitemap.xml', { force: true });
  console.warn('VITE_SITE_URL is not set: sitemap.xml skipped.');
}

writeFileSync('public/robots.txt', `${robots.join('\n')}\n`);
