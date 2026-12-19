// Menyalin situs (di folder induk) ke app/www supaya dibungkus Capacitor.
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..', '..'), out = path.resolve(__dirname, '..', 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'analis.html', 'manifest.webmanifest']) fs.copyFileSync(path.join(root, f), path.join(out, f));
fs.cpSync(path.join(root, 'icons'), path.join(out, 'icons'), { recursive: true });
// sw.js sengaja tidak disalin: aplikasi sudah membawa filenya sendiri.
let h = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
h = h.replace(/if\('serviceWorker' in navigator[\s\S]*?\n}\n/, '');
fs.writeFileSync(path.join(out, 'index.html'), h);
console.log('www siap:', fs.readdirSync(out).join(', '));
