const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

for (let l of lines) {
  if (l.includes('href="/portfolio"')) {
    let match = l.match(/.{0,200}href="\/portfolio".{0,200}/);
    if (match) console.log(match[0]);
  }
}
