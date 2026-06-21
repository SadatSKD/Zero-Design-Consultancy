const fs = require('fs');
const path = require('path');

const files = [
  'page.tsx',
  'about/page.tsx',
  'contact/page.tsx',
  'portfolio/page.tsx',
  'service/page.tsx',
  'portfolio/modern-urban-home/page.tsx',
  'service/conceptual-design/page.tsx'
];

files.forEach(file => {
  const filepath = path.join('e:/Galib Bhai/src/app', file);
  if (!fs.existsSync(filepath)) {
    console.log("Not found:", filepath);
    return;
  }
  
  let content = fs.readFileSync(filepath, 'utf8');

  // Add imports
  if (!content.includes('import Header')) {
    if (content.includes('import { SiteSettings }')) {
      content = content.replace(/import { SiteSettings } from "@\/models\/SiteSettings";/, 
        `import { SiteSettings } from "@/models/SiteSettings";\nimport Header from "@/components/Header";\nimport Footer from "@/components/Footer";`);
    } else {
      content = `import Header from "@/components/Header";\nimport Footer from "@/components/Footer";\n` + content;
    }
  }
  
  // Replace header-section
  content = content.replace(/<section className="header-section">.*?<\/section>/s, '<Header activePath="/' + file.split('/')[0] + '" />');
  
  // Replace footer section
  content = content.replace(/<section className="footer">.*?<\/section>/s, '<Footer />');

  fs.writeFileSync(filepath, content, 'utf8');
  console.log("Updated", filepath);
});
