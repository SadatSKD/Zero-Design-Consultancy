const fs = require('fs');
const cp = require('child_process');

try {
  const output = cp.execSync('git show HEAD:src/app/page.tsx', { encoding: 'utf8' });
  fs.writeFileSync('page_original.tsx', output, 'utf8');
  console.log('Successfully wrote page_original.tsx');
} catch (e) {
  console.error(e);
}
