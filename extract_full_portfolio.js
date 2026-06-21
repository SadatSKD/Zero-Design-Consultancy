const fs = require('fs');
const transcript = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8');

const regex = /<section className="portfolio">[\s\S]*?<\/section>/g;
let match;
while ((match = regex.exec(transcript)) !== null) {
  if (match[0].includes('data-delay={4000}')) {
     fs.writeFileSync('full_portfolio.txt', match[0]);
     console.log('Found full portfolio section!');
     break;
  }
}
