const fs = require('fs');

const logPath = 'C:\\Users\\sadat\\.gemini\\antigravity\\brain\\789b37ea-4f11-49d1-a406-d8972e35d555\\.system_generated\\logs\\transcript.jsonl';
const lines = fs.readFileSync(logPath, 'utf8').split('\n');

for (const line of lines) {
  if (!line) continue;
  try {
    const obj = JSON.parse(line);
    if (obj.tool_calls) {
      for (const call of obj.tool_calls) {
        if (call.name === 'multi_replace_file_content' || call.name === 'replace_file_content') {
          if (JSON.stringify(call.args).includes('app/page.tsx')) {
            console.log("FOUND EDIT AT STEP", obj.step_index);
            console.log(JSON.stringify(call.args, null, 2));
            console.log("---------------------------------------------------");
          }
        }
      }
    }
  } catch (e) {}
}
