const fs = require('fs');
let raw = fs.readFileSync('perfect_reconstruct_recovered.js', 'utf8').trim();

if (raw.startsWith('"') && raw.endsWith('"')) {
  // Let's use JSON.parse by wrapping it back or just unescaping manually
  try {
    // We can parse it by replacing actual control characters if needed, or by using JSON.parse on it directly
    // Since it starts and ends with double quotes, it is a JSON string.
    // Let's try parsing it as JSON.
    const content = JSON.parse(raw);
    fs.writeFileSync('scratch/perfect_reconstructed.js', content, 'utf8');
    console.log('JSON.parse succeeded');
  } catch (e) {
    console.log('JSON.parse failed:', e.message);
    // manual unescape if JSON.parse fails
    let content = raw.slice(1, -1);
    content = content
      .replace(/\\r/g, '\r')
      .replace(/\\n/g, '\n')
      .replace(/\\t/g, '\t')
      .replace(/\\"/g, '"')
      .replace(/\\\\/g, '\\');
    fs.writeFileSync('scratch/perfect_reconstructed.js', content, 'utf8');
    console.log('Manual unescape fallback succeeded');
  }
} else {
  console.log('Not a quoted string');
}
