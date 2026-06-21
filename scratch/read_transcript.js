const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

const history = [];
for (let l of lines) {
  if (!l) continue;
  try {
    const obj = JSON.parse(l);
    if (obj.type === 'USER_INPUT') {
      history.push({ role: 'USER', content: obj.content });
    } else if (obj.type === 'PLANNER_RESPONSE' && obj.content) {
      history.push({ role: 'MODEL', content: obj.content });
    }
  } catch (e) {}
}

console.log('--- USER AND MODEL CONVERSATION ---');
let userCount = 0;
history.forEach((h, idx) => {
  if (h.role === 'USER') {
    userCount++;
    console.log(`\n=== USER MSG #${userCount} (Index ${idx}) ===`);
    console.log(h.content);
    // Print the model reply after this user message
    if (history[idx + 1] && history[idx + 1].role === 'MODEL') {
      console.log(`\n[MODEL REPLY]`);
      console.log(history[idx + 1].content.slice(0, 500) + (history[idx + 1].content.length > 500 ? '...' : ''));
    }
  }
});
