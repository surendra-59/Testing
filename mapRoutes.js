import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

// Map of inner text to paths
const map = {
    'Dashboard': '/dashboard',
    'Loan Applications': '/applications-review',
    'Applications': '/applications-review',
    'KYC Reviews': '/kyc',
    'KYC Status': '/kyc',
    'Apply Loan': '/loan-application',
    'My Predictions': '/loan-prediction',
    'Loan Status': '/loan-prediction',
    'Reports': '/analysis-report',
    'Analysis': '/analysis-report',
    'Sign In': '/dashboard',
    'Home': '/',
    'Log in': '/',
    'Profile': '#',
    'Settings': '#',
    'Support': '#',
    'Customers': '#',
    'Create Account': '/dashboard',
    'Start Review': '/applications-review',
    'View Queue': '/applications-review',
    'View All': '/applications-review',
    'New Application': '/loan-application'
};

files.forEach(file => {
    let content = fs.readFileSync(path.join(pagesDir, file), 'utf8');

    // For <Link to="#">...Text...</Link>
    content = content.replace(/<Link\s+to="[^"]*"\s*([^>]*)>(.*?)<\/Link>/gs, (match, attrs, inner) => {
        // Just extract text without HTML tags to check against map
        const textOnly = inner.replace(/<[^>]+>/g, '').trim();
        let exactMatch = map[textOnly];

        if (exactMatch) {
            return `<Link to="${exactMatch}" ${attrs}>${inner}</Link>`;
        }

        // Try substring match if exact match fails
        for (const [key, val] of Object.entries(map)) {
            if (inner.includes(key) && !inner.includes('to=')) {
                return `<Link to="${val}" ${attrs}>${inner}</Link>`;
            }
        }

        return match;
    });

    // Also fix any <button> that should be links (if any remained)
    // Actually user says "make button to work when click", maybe they meant "New Application" button?
    // Let's replace button with Link for New Application, Start Review, Export Report etc.
    content = content.replace(/<button([^>]*)>(.*?)<\/button>/gs, (match, attrs, inner) => {
        if (attrs.includes('onClick')) return match;

        const textOnly = inner.replace(/<[^>]+>/g, '').trim();
        let exactMatch = map[textOnly];
        if (exactMatch) {
            return `<Link to="${exactMatch}" ${attrs}>${inner}</Link>`;
        }

        for (const [key, val] of Object.entries(map)) {
            if (inner.includes(key)) {
                return `<Link to="${val}" ${attrs}>${inner}</Link>`;
            }
        }
        return match;
    });

    fs.writeFileSync(path.join(pagesDir, file), content);
});
console.log('Done mapping links and buttons to routes.');
