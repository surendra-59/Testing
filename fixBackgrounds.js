import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix: style={{ backgroundImage: 'url('https...
    content = content.replace(/backgroundImage: 'url\('([^']+)' \}\}/g, 'backgroundImage: `url("${$1}")` }}');
    content = content.replace(/backgroundImage: 'url\('([^']+)'(?!\s*\}\})/g, 'backgroundImage: `url("${$1}")`');

    fs.writeFileSync(filePath, content);
    console.log('Fixed ' + file);
});
