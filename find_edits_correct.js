const fs = require('fs');

const logPath = 'C:\\Users\\sadat\\.gemini\\antigravity\\brain\\789b37ea-4f11-49d1-a406-d8972e35d555\\.system_generated\\logs\\transcript.jsonl';
if (!fs.existsSync(logPath)) {
  console.error('Log file not found');
  process.exit(1);
}

const lines = fs.readFileSync(logPath, 'utf8').split('\n');
const edits = [];

for (const line of lines) {
  if (!line) continue;
  try {
    const obj = JSON.parse(line);
    if (obj.tool_calls) {
      for (const call of obj.tool_calls) {
        if (call.name === 'multi_replace_file_content' || call.name === 'replace_file_content') {
          const target = call.args.TargetFile || '';
          // Normalize slashes and check if it's the home page.tsx
          const normalizedTarget = target.replace(/\\/g, '/').toLowerCase();
          if (normalizedTarget.includes('src/app/page.tsx') && !normalizedTarget.includes('admin') && !normalizedTarget.includes('portfolio/page.tsx')) {
            edits.push({
              step_index: obj.step_index,
              name: call.name,
              args: call.args
            });
          }
        }
      }
    }
  } catch (e) {}
}

fs.writeFileSync('edits_correct.json', JSON.stringify(edits, null, 2), 'utf8');
console.log(`Found ${edits.length} edits targeting src/app/page.tsx`);
