const fs = require('fs');
const path = require('path');
const distDir = 'dist';
let html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

// Inline local stylesheet links: <link rel=stylesheet href=/file.css>
html = html.replace(/<link[^>]*rel=stylesheet[^>]*href=["']?(\/[^"'>\s]+\.css)["']?[^>]*>/gi, (m, href) => {
  const file = path.join(distDir, href.replace(/^\//, ''));
  if (fs.existsSync(file)) {
    return '<style>' + fs.readFileSync(file, 'utf8') + '</style>';
  }
  return m;
});

// Also handle href-before-rel ordering for remote font stylesheet — leave untouched (remote).

// Inline local module scripts: <script type=module src=/file.js></script>
html = html.replace(/<script[^>]*src=["']?(\/[^"'>\s]+\.js)["']?[^>]*><\/script>/gi, (m, src) => {
  const file = path.join(distDir, src.replace(/^\//, ''));
  if (fs.existsSync(file)) {
    return '<script type="module">' + fs.readFileSync(file, 'utf8') + '</script>';
  }
  return m;
});

fs.writeFileSync('bundle.html', html);
console.log('bundle.html written:', (fs.statSync('bundle.html').size / 1024).toFixed(0) + ' KB');
