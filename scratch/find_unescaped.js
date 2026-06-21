const fs = require('fs');
const lines = fs.readFileSync('scratch/write_reconstructed_page.js', 'utf8').split('\n');
lines.forEach((line, idx) => {
  let pos = -1;
  while ((pos = line.indexOf('${', pos + 1)) !== -1) {
    if (pos === 0 || line[pos - 1] !== '\\') {
      console.log((idx + 1) + ':', line.trim());
    }
  }
});
