const fs = require('fs');
let content = fs.readFileSync('page_compiled.js', 'utf8').trim();

if (content.startsWith('"') && content.endsWith('"')) {
  console.log('File is wrapped in quotes. Slicing and unescaping...');
  let parsed = content.slice(1, -1);
  parsed = parsed.replace(/\\r/g, '\r')
                 .replace(/\\n/g, '\n')
                 .replace(/\\t/g, '\t')
                 .replace(/\\"/g, '"')
                 .replace(/\\\\/g, '\\')
                 .replace(/\\\`/g, '`')
                 .replace(/\\\$/g, '$');
  fs.writeFileSync('scratch/page_compiled_unquoted.js', parsed, 'utf8');
  console.log('Successfully wrote scratch/page_compiled_unquoted.js');
} else {
  console.log('File is not wrapped in quotes. Copying directly...');
  fs.writeFileSync('scratch/page_compiled_unquoted.js', content, 'utf8');
}
