const fs = require('node:fs/promises');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { minify } = require('html-minifier-terser');

// Copy only public assets; never publish repository tooling or dependencies.
const assets = ['index.html', '404.html', 'site.css', '.nojekyll', '.well-known',
  'robots.txt', 'llms.txt', 'sitemap.xml', 'sitemap_index.xml', 'feed', 'events',
  'thanks-for-subscribing', 'educational-seminar-in-frisco-june-17-2026',
  'author', 'privacy-policy', 'category', 'supporting-tca', 'contact', 'wp-content'];
async function compact(dir, css) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await compact(file, css);
    else if (file.endsWith('.html')) {
      const source = await fs.readFile(file, 'utf8');
      // Replace only the shared stylesheet, in place to preserve cascade order.
      const inlined = source.replace('<link rel="stylesheet" href="/site.css">',
        () => `<style data-source="site.css">${css}</style>`);
      let output = await minify(inlined, {
        collapseWhitespace: true,
        conservativeCollapse: true,
        // Keep comments, optional tags, quotes, inline CSS/JS and attribute values.
        removeComments: false,
        minifyCSS: false,
        minifyJS: false,
      });
      // Hash the exact emitted inline scripts after HTML whitespace normalization.
      const hashes = [...output.matchAll(/<script>([\s\S]*?)<\/script>/g)]
        .map(([, script]) => "'sha256-" + createHash('sha256').update(script).digest('base64') + "'");
      if (hashes.length) output = output.replace(/script-src (?:'sha256-[^']+'\s*)+/, 'script-src ' + hashes.join(' ') + ' ');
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
