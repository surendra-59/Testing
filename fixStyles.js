import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');

    // Replace: style='background-image: url("...");'
    // With: style={{ backgroundImage: 'url("...")' }}
    content = content.replace(/style='background-image:\s*url\((["'])(.*?)\1\);?'/g, "style={{ backgroundImage: `url(\"$2\")` }}");

    // Also handle double quotes format if any: style="background-image: url('...');"
    content = content.replace(/style="background-image:\s*url\((["'])(.*?)\1\);?"/g, "style={{ backgroundImage: `url(\"$2\")` }}");

    // Replace any remaining data-alt attributes if they cause issues? They shouldn't.

    fs.writeFileSync(path.join(pagesDir, file), content);
});

console.log('Fixed inline styles.');
