import fs from 'fs';
import path from 'path';

const pagesDir = path.join(process.cwd(), 'src', 'pages');
const files = fs.readdirSync(pagesDir).filter(f => f.endsWith('.jsx'));

const replacements = {
    'LoginPage.jsx': [
        { from: /<button([^>]+)>(.*?)Register(.*?)<\/button>/gs, to: '<Link to="/register"$1>$2Register$3</Link>' },
        { from: /<button([^>]+)>(.*?)Sign In(.*?)<\/button>/gs, to: '<Link to="/dashboard"$1>$2Sign In$3</Link>' }
    ],
    'RegistrationPage.jsx': [
        { from: /<a([^>]*)>Log in<\/a>/g, to: '<Link to="/" $1>Log in</Link>' },
        { from: /<button([^>]+)>(.*?)Create Account(.*?)<\/button>/gs, to: '<Link to="/dashboard"$1>$2Create Account$3</Link>' }
    ],
    'BankerMainDashboard.jsx': [
        { from: /<a([^>]*)>(.*?)Dashboard(.*?)<\/a>/gs, to: '<Link to="/dashboard"$1>$2Dashboard$3</Link>' },
        { from: /<a([^>]*)>(.*?)Applications(.*?)<\/a>/gs, to: '<Link to="/applications-review"$1>$2Applications$3</Link>' },
        { from: /<a([^>]*)>(.*?)Analytics(.*?)<\/a>/gs, to: '<Link to="/analysis-report"$1>$2Analytics$3</Link>' },
        { from: /<a([^>]*)>(.*?)View Queue(.*?)<\/a>/gs, to: '<Link to="/applications-review"$1>$2View Queue$3</Link>' }
    ],
    'BankerApplicationReview.jsx': [
        { from: /<a([^>]*)>(.*?)Dashboard(.*?)<\/a>/gs, to: '<Link to="/dashboard"$1>$2Dashboard$3</Link>' },
        { from: /<a([^>]*)>(.*?)Applications(.*?)<\/a>/gs, to: '<Link to="/applications-review"$1>$2Applications$3</Link>' },
        { from: /<a([^>]*)>(.*?)Analytics(.*?)<\/a>/gs, to: '<Link to="/analysis-report"$1>$2Analytics$3</Link>' }
    ],
    'BankerAnalysisReport.jsx': [
        { from: /<a([^>]*)>(.*?)Dashboard(.*?)<\/a>/gs, to: '<Link to="/dashboard"$1>$2Dashboard$3</Link>' },
        { from: /<a([^>]*)>(.*?)Analysis(.*?)<\/a>/gs, to: '<Link to="/analysis-report"$1>$2Analysis$3</Link>' }
    ],
    'UserKYCVerification.jsx': [
        { from: /<a([^>]*)>(.*?)Dashboard(.*?)<\/a>/gs, to: '<Link to="/"$1>$2Dashboard$3</Link>' },
        { from: /<a([^>]*)>(.*?)Loan Application(.*?)<\/a>/gs, to: '<Link to="/loan-application"$1>$2Loan Application$3</Link>' }
    ],
    'UserLoanPrediction.jsx': [
        { from: /<a([^>]*)>(.*?)Dashboard(.*?)<\/a>/gs, to: '<Link to="/"$1>$2Dashboard$3</Link>' }
    ],
    'UserLoanApplication.jsx': [
        { from: /<a([^>]*)>(.*?)Dashboard(.*?)<\/a>/gs, to: '<Link to="/"$1>$2Dashboard$3</Link>' },
        { from: /<button([^>]+)>(.*?)Submit Application(.*?)<\/button>/gs, to: '<Link to="/loan-prediction"$1>$2Submit Application$3</Link>' }
    ]
};

files.forEach(file => {
    const filePath = path.join(pagesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Replace missing import if used
    if (!content.includes('import { Link')) {
        content = content.replace("import React from 'react';", "import React from 'react';\nimport { Link, useNavigate } from 'react-router-dom';");
    }

    // Common a tag replacements
    content = content.replace(/<a([^>]*)href="#"([^>]*)>/g, '<Link to="#"$1$2>');
    // Now replace all closing a tags
    content = content.replace(/<\/a>/g, '</Link>');

    // Specific link mapping
    if (replacements[file]) {
        replacements[file].forEach(repl => {
            content = content.replace(repl.from, repl.to);
        });
    }

    fs.writeFileSync(filePath, content);
    console.log('Updated ' + file);
});
