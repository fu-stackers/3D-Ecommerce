const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const ASSETS_BASE = 'https://reel-ref-try-the-look.vercel.app/assets/';

// 1. Process CSS
console.log('Processing CSS...');
let css = fs.readFileSync(path.join(DIR, 'original_style.css'), 'utf8');
const fontBuf = fs.readFileSync(path.join(DIR, 'inter-600.woff2'));
const fontB64 = fontBuf.toString('base64');
css = css.replace("url('assets/inter-600.woff2')", "url('data:font/woff2;base64," + fontB64 + "')");
fs.writeFileSync(path.join(DIR, 'style.css'), css, 'utf8');
console.log('style.css written, length:', css.length);

// 2. Process HTML
console.log('Processing HTML...');
let html = fs.readFileSync(path.join(DIR, 'original.html'), 'utf8');

// Replace all occurrences of assets/ that are not already preceded by vercel.app/
html = html.replace(/(?<!vercel\.app\/)assets\/([a-zA-Z0-9_\-\.]+)/g, (match, filename) => {
  return ASSETS_BASE + filename;
});

const remainingAssets = html.match(/(?<!vercel\.app\/)assets\/[a-zA-Z0-9_\-\.]+/g);
console.log('Remaining relative assets in HTML (should be null):', remainingAssets);

fs.writeFileSync(path.join(DIR, 'index.html'), html, 'utf8');
console.log('index.html written, length:', html.length);

// 3. Process JS
console.log('Processing JS...');
let js = fs.readFileSync(path.join(DIR, 'original_app.js'), 'utf8');
const catalog = JSON.parse(fs.readFileSync(path.join(DIR, 'native-catalog.json'), 'utf8'));

// Rewrite catalog image paths to absolute
catalog.looks.forEach(l => {
  if (l.image && l.image.startsWith('assets/')) {
    l.image = 'https://reel-ref-try-the-look.vercel.app/' + l.image;
  }
});
catalog.items.forEach(item => {
  if (item.image && item.image.startsWith('assets/')) {
    item.image = 'https://reel-ref-try-the-look.vercel.app/' + item.image;
  }
});

const inlineCatalogStr = JSON.stringify(catalog);

// Replace fetch('native-catalog.json').then(response => { if (!response.ok)... return response.json(); })
// with Promise.resolve(catalog) directly feeding into data validation
const fetchBlockRegex = /fetch\('native-catalog\.json'\)\.then\(response\s*=>\s*\{[\s\S]*?return response\.json\(\);\s*\}\)/;
js = js.replace(fetchBlockRegex, 'Promise.resolve(' + inlineCatalogStr + ')');

// Remove service worker registration at the end
js = js.replace(/if\s*\('serviceWorker' in navigator\)\s*navigator\.serviceWorker\.register\('\.\/sw\.js'\)\.catch\(\(\)\s*=>\s*\{\}\);?/, '');

fs.writeFileSync(path.join(DIR, 'app.js'), js, 'utf8');
console.log('app.js written, length:', js.length);

// 4. Also create a fully standalone single-file version standalone.html
console.log('Creating standalone.html...');
let standaloneHtml = html;
standaloneHtml = standaloneHtml.replace('<link rel="stylesheet" href="style.css">', '<style>' + css + '</style>');
standaloneHtml = standaloneHtml.replace('<script src="app.js" defer></script>', '<script>' + js + '</script>');
fs.writeFileSync(path.join(DIR, 'standalone.html'), standaloneHtml, 'utf8');
console.log('standalone.html written, length:', standaloneHtml.length);

console.log('All done successfully!');
