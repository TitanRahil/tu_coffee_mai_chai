import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pagesDir = path.join(__dirname, 'src', 'pages');

const files = fs.readdirSync(pagesDir);

files.forEach(file => {
    if (file.startsWith('Menu') && file.endsWith('Page.tsx')) {
        const filePath = path.join(pagesDir, file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        let changed = false;
        
        // This targets the container holding the Order Now button that was previously injected
        const newContent = content.replace(
            '<div className="flex justify-center mb-12">',
            '<div className="flex justify-center mt-8 mb-16">'
        );

        if (newContent !== content) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Updated spacing in ${file}`);
        } else {
            console.log(`Skipped ${file}`);
        }
    }
});
