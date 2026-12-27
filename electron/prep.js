// Copies the web app into ./app and points Three.js and JSZip at bundled copies, so the 3D view works offline.
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, 'app');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'vendor'), { recursive: true });
fs.copyFileSync(require.resolve('three/build/three.min.js'), path.join(out, 'vendor', 'three.min.js'));
fs.copyFileSync(require.resolve('jszip/dist/jszip.min.js'), path.join(out, 'vendor', 'jszip.min.js'));
let html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const before = html;
html = html
  .replace(/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js/, 'vendor/three.min.js')
  .replace(/https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/jszip\/3\.10\.1\/jszip\.min\.js/, 'vendor/jszip.min.js');
if (html === before || html.includes('cdnjs.cloudflare.com')) throw new Error('prep: could not point Three.js/JSZip at the bundled copies');
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.copyFileSync(path.join(__dirname, '..', 'partfinder.html'), path.join(out, 'partfinder.html'));
console.log('prepared', out);
