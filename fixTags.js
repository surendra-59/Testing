import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Fix mismatched tags. The previous regex converted `<button...>` to `<Link...>` but sometimes the closing tag `</button>` was missed because of the multiline issues or varying contents.
    // And sometimes it converted `</button>` to `</Link>` but missed the opening `<button>`.

    // The easiest fix is to find all cases where a `<Link` was opened, and a `</button>` is closing it.
    content = content.replace(/<Link([^>]+)>(.*?)<\/button>/gs, '<Link$1>$2</Link>');

    // And cases where `<button` was opened, and a `</Link>` is closing it.
    content = content.replace(/<button([^>]+)>(.*?)<\/Link>/gs, '<Link$1>$2</Link>');

    fs.writeFileSync(filePath, content);
    console.log('Fixed tags in ' + file);
});
