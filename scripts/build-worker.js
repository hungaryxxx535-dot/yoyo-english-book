// 把 index.html 内嵌进 Cloudflare Worker（src/index.js），
// 然后运行：npx wrangler@latest deploy --temporary
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const body =
  'const HTML = ' + JSON.stringify(html) + ';\n' +
  'export default {\n' +
  '  async fetch() {\n' +
  "    return new Response(HTML, {\n" +
  "      headers: { 'Content-Type': 'text/html; charset=utf-8' }\n" +
  '    });\n' +
  '  }\n' +
  '};\n';

fs.mkdirSync(path.join(root, 'src'), { recursive: true });
fs.writeFileSync(path.join(root, 'src', 'index.js'), body);
console.log('src/index.js generated (' + body.length + ' bytes)');
