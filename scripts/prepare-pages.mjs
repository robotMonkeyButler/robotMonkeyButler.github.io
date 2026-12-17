import { mkdirSync, renameSync, writeFileSync } from 'node:fs';

// vinext 开启 trailingSlash 会在预渲染 /misc 时返回 308。
// 导出后再生成 GitHub Pages 所需的 /misc/ 目录。
mkdirSync('dist/client/misc', { recursive: true });
renameSync('dist/client/misc.html', 'dist/client/misc/index.html');

const siteUrl = 'https://robotmonkeybutler.github.io/';
const lastmod = new Date().toISOString().slice(0, 10);

writeFileSync(
  'dist/client/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
  <url>
    <loc>${siteUrl}misc/</loc>
    <lastmod>${lastmod}</lastmod>
  </url>
</urlset>
`,
);
