const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');

let stepIdx = 0;
for (let l of lines) {
  if (!l) continue;
  try {
    const obj = JSON.parse(l);
    stepIdx++;
    if (obj.type === 'USER_INPUT') {
      console.log(`\n--- STEP ${stepIdx} USER_INPUT ---`);
      console.log(obj.content);
    }
    if (obj.tool_calls) {
      for (let tc of obj.tool_calls) {
        if (tc.name === 'write_to_file' || tc.name === 'replace_file_content' || tc.name === 'multi_replace_file_content') {
          console.log(`  Step ${stepIdx}: Call ${tc.name} on ${tc.args.TargetFile || tc.args.TargetFile}`);
          console.log(`    Desc: ${tc.args.Description}`);
        }
      }
    }
  } catch (e) {}
}
