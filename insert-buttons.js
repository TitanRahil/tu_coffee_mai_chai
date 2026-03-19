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
        
        content = content.replace(
            /<h1 className="text-4xl md:text-6xl font-bold font-display text-center mb-12">\s*([\s\S]*?)\s*<\/h1>/g,
            (match, p1) => {
                changed = true;
                return `<h1 className="text-4xl md:text-6xl font-bold font-display text-center mb-4">\n                    ${p1}\n                </h1>\n                <div className="flex justify-center mb-12">\n                    <Link to="/order-now" className="bg-brand-orange text-white px-8 py-3 font-black uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 shadow-lg active:scale-95 text-sm md:text-base">Order Now</Link>\n                </div>`;
            }
        );

        if (changed) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated ${file}`);
        } else {
            console.log(`Skipped ${file}`);
        }
    }
});
