const fs = require('fs');

const logPath = 'C:\\Users\\sadat\\.gemini\\antigravity\\brain\\789b37ea-4f11-49d1-a406-d8972e35d555\\.system_generated\\logs\\transcript.jsonl';
const lines = fs.readFileSync(logPath, 'utf8').split('\n');

for (const line of lines) {
  if (!line) continue;
  try {
    const obj = JSON.parse(line);
    if (obj.step_index === 1056 && obj.type === 'VIEW_FILE') {
      console.log(obj.content);
    }
  } catch (e) {}
}
