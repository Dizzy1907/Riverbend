// Copies the game into the app: same page, plus Capacitor's bridge script so the AdMob plugin can be called.
const fs = require('fs');
const page = fs.readFileSync('../index.html', 'utf8');
if (!page.includes('<script id="logic">')) throw new Error('game page changed: no <script id="logic">');
fs.mkdirSync('www', { recursive: true });
fs.writeFileSync('www/index.html', page.replace('<script id="logic">', '<script src="capacitor.js"></script>\n<script id="logic">'));
fs.cpSync('../art', 'www/art', { recursive: true });
fs.copyFileSync('node_modules/@capacitor/core/dist/capacitor.js', 'www/capacitor.js');
console.log('www ready');
