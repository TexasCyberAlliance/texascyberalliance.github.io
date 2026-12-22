const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const path = require('node:path');
const { minify } = require('html-minifier-terser');

// Copy only public assets; never publish repository tooling or dependencies.
const assets = ['index.html', '404.html', 'site.css', '.nojekyll', '.well-known',
  'robots.txt', 'llms.txt', 'sitemap.xml', 'sitemap_index.xml', 'feed', 'events',
  'thanks-for-subscribing', 'educational-seminar-in-frisco-june-17-2026',
  'author', 'privacy-policy', 'category', 'supporting-tca', 'contact', 'wp-content'];

// GitHub Pages cannot send security headers, so each generated page carries a
// Content-Security-Policy meta tag. Pages run no scripts unless listed below.
// Review DEPENDENCIES.md before adding an origin.
const basePolicy = {
  'default-src': ["'none'"],
  'img-src': ["'self'"],
  'style-src': ["'self'", "'unsafe-inline'"],
  'base-uri': ["'none'"],
  'form-action': ["'none'"],
};
const pagePolicies = {
  // MailerLite signup embed.
  'contact/index.html': {
    'script-src': ['https://groot.mailerlite.com', 'https://assets.mailerlite.com',
      'https://assets.mlcdn.com', 'https://static.mailerlite.com'],
    'connect-src': ['https://assets.mailerlite.com'],
    'img-src': ["'self'", 'https://track.mailerlite.com'],
    'form-action': ['https://assets.mailerlite.com'],
  },
};
const charset = '<meta charset="utf-8">';

// Allow a page's own inline scripts by hash. JSON-LD and other data blocks never run.
function scriptHashes(html) {
  const hashes = [];
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const type = /\stype\s*=\s*["']?([^"'\s>]+)/i.exec(attributes)?.[1].toLowerCase();
    if (/\ssrc\s*=/i.test(attributes)) continue;
    if (type && !['text/javascript', 'application/javascript', 'module'].includes(type)) continue;
    const digest = crypto.createHash('sha256').update(body.replace(/\r\n?/g, '\n')).digest('base64');
    hashes.push(`'sha256-${digest}'`);
  }
  return hashes;
}

function addPolicy(page, html) {
  if (!/<html[\s>]/i.test(html)) return html; // Redirect stubs such as feed/index.html.
  if (!html.includes(charset)) throw new Error(`${page}: ${charset} is required for the Content-Security-Policy`);
  const policy = { ...basePolicy, ...pagePolicies[page] };
  const hashes = scriptHashes(html);
  if (hashes.length) policy['script-src'] = [...(policy['script-src'] || []), ...hashes];
  const content = Object.entries(policy).map(([name, sources]) => `${name} ${sources.join(' ')}`).join('; ');
  return html.replace(charset, () => `${charset}<meta http-equiv="Content-Security-Policy" content="${content}">`);
}

async function compact(dir, css) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await compact(file, css);
    else if (file.endsWith('.html')) {
      const source = await fs.readFile(file, 'utf8');
      // Replace only the shared stylesheet, in place to preserve cascade order.
      const inlined = source.replace('<link rel="stylesheet" href="/site.css">',
        () => `<style data-source="site.css">${css}</style>`);
      const minified = await minify(inlined, {
        collapseWhitespace: true,
        conservativeCollapse: true,
        // Keep comments, optional tags, quotes, inline CSS/JS and attribute values.
        removeComments: false,
        minifyCSS: false,
        minifyJS: false,
      });
      // Hash scripts in the final markup so the policy matches what browsers receive.
      const output = addPolicy(path.relative('_site', file).split(path.sep).join('/'), minified);
      await fs.writeFile(file, output);
      console.log(`${file}: ${Buffer.byteLength(source)} -> ${Buffer.byteLength(output)} bytes`);
    }
  }
}
(async () => {
  await fs.rm('_site', { recursive: true, force: true });
  await fs.mkdir('_site');
  for (const asset of assets) await fs.cp(asset, path.join('_site', asset), { recursive: true });
  const css = await fs.readFile('site.css', 'utf8');
  if (/<\/style/i.test(css)) throw new Error('site.css cannot contain an HTML style closing tag');
  await compact('_site', css);
})().catch(error => { console.error(error); process.exitCode = 1; });
