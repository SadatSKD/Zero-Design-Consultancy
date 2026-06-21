const fs = require('fs');
const content = fs.readFileSync('src/app/page.tsx', 'utf8');
const sections = content.split('</section>');
sections.forEach((sec, idx) => {
  const line = sec.trim().split('\n')[0] || '';
  console.log(`Section ${idx}: ${line.substring(0, 80)}`);
});
