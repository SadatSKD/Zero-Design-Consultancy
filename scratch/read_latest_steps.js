const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

let start = false;
let stepIdx = 0;
for (let l of lines) {
  if (!l) continue;
  try {
    const obj = JSON.parse(l);
    stepIdx++;
    if (obj.type === 'USER_INPUT' && obj.content && obj.content.includes('can we show upto 6 projects')) {
      start = true;
    }
    if (start) {
      console.log(`\n=== STEP ${stepIdx} (Source: ${obj.source}, Type: ${obj.type}, Status: ${obj.status}) ===`);
      if (obj.content) console.log('Content:', obj.content.slice(0, 300));
      if (obj.tool_calls) {
        console.log('Tool Calls:', JSON.stringify(obj.tool_calls, null, 2));
      }
    }
  } catch (e) {}
}
