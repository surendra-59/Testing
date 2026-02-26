import fs from 'fs';
import path from 'path';

const screens = JSON.parse(fs.readFileSync('./screens.json', 'utf8'));

async function fetchAndConvert() {
    const pagesDir = path.join(process.cwd(), 'src', 'pages');
    if (!fs.existsSync(pagesDir)) {
        fs.mkdirSync(pagesDir, { recursive: true });
    }

    for (const screen of screens) {
        console.log(`Fetching ${screen.componentName}...`);
        const res = await fetch(screen.url);
        const html = await res.text();

        // Extract everything inside <body>
        const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
        let bodyContent = bodyMatch ? bodyMatch[1] : html;

        // Clean up unnecessary scripts/styles specifically injected by stitch
        bodyContent = bodyContent.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '');

        // React specific transformations
        let jsx = bodyContent
            .replace(/class=/g, 'className=')
            .replace(/for=/g, 'htmlFor=')
            // simple inline style replacements for the generated SVGs or fonts
            .replace(/style="([^"]*)"/g, (match, styleString) => {
                const styleObj = styleString.split(';').filter(s => s.trim()).reduce((acc, rule) => {
                    const [key, value] = rule.split(':').map(s => s.trim());
                    const camelKey = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
                    acc.push(`${camelKey}: '${value}'`);
                    return acc;
                }, []);
                return `style={{ ${styleObj.join(', ')} }}`;
            })
            // Self-closing tags fixes
            .replace(/<img(.*?)>/g, (match) => match.endsWith('/>') ? match : match.replace(/>$/, ' />'))
            .replace(/<input(.*?)>/g, (match) => match.endsWith('/>') ? match : match.replace(/>$/, ' />'))
            .replace(/<hr(.*?)>/g, (match) => match.endsWith('/>') ? match : match.replace(/>$/, ' />'))
            .replace(/<br(.*?)>/g, (match) => match.endsWith('/>') ? match : match.replace(/>$/, ' />'))
            // Comment replacements
            .replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');

        // Fix any stray style tags inside body if they exist
        jsx = jsx.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, '');

        const componentCode = `
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function ${screen.componentName}() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display flex flex-col antialiased">
      ${jsx.trim()}
    </div>
  );
}
    `;

        fs.writeFileSync(path.join(pagesDir, `${screen.componentName}.jsx`), componentCode.trim());
        console.log(`Saved ${screen.componentName}.jsx`);
    }
}

fetchAndConvert().catch(console.error);
