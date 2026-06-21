const fs = require('fs');

const transcript = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8');
const lines = transcript.split('\n');

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('File Path: `file:///e:/Galib%20Bhai/src/app/page.tsx`')) {
    const obj = JSON.parse(line);
    if (obj.content.includes('<section className="portfolio">')) {
      fs.writeFileSync('portfolio_section.txt', obj.content);
      console.log('Saved portfolio section!');
      break;
    }
  }
}
