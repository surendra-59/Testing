import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));
let fixedAny = false;

files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    const originalLength = content.length;
    // Regex matches <Link ..., but does not match if to=" or to={' is inside it.
    // simpler regex:
    // We can just find all `<Link ` and if it doesn't contain ` to=`, we add it.

    // a safe way: replace <Link... > 
    content = content.replace(/<Link\s+([^>]+)>/g, (match, p1) => {
        if (!p1.includes('to=')) {
            return `<Link to="#" ${p1}>`;
        }
        return match;
    });

    // also need to handle <Link> without attributes
    content = content.replace(/<Link>/g, '<Link to="#">');

    if (content !== fs.readFileSync(filePath, 'utf8')) {
        fs.writeFileSync(filePath, content);
        console.log('Fixed ' + file);
        fixedAny = true;
    }
});

if (!fixedAny) {
    console.log('No files needed fixing.');
}
