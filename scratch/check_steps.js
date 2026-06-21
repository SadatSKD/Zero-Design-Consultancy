const fs = require('fs');
const files = fs.readdirSync('.').filter(f => f.startsWith('step_') && f.endsWith('_recovered.txt'));
for (let f of files) {
  const content = fs.readFileSync(f, 'utf-8');
  console.log(`=== ${f} ===`);
  console.log(content.split('\n').slice(0, 5).join('\n'));
}
