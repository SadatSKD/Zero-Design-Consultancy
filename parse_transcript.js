const fs = require('fs');
const lines = fs.readFileSync('C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl', 'utf8').split('\n');
let fullText = "";
for (let l of lines) {
  if (!l) continue;
  try {
    const obj = JSON.parse(l);
    if (obj.type === 'PLANNER_RESPONSE' && obj.content) {
      fullText += obj.content + '\n';
    }
    if (obj.tool_calls && obj.tool_calls.length > 0) {
      for (const tc of obj.tool_calls) {
        if (tc.name === 'view_file' && tc.args && tc.args.AbsolutePath && tc.args.AbsolutePath.includes('page.tsx')) {
          // Just noting that view_file was called
        }
      }
    }
    // Responses from tools:
    if (obj.source === 'SYSTEM' && obj.content && obj.content.includes('File Path: `file:///e:/Galib%20Bhai/src/app/page.tsx`')) {
       if (obj.content.includes('400:')) {
           fs.writeFileSync('transcript_part.txt', obj.content);
           console.log('Found it!');
       }
    }
  } catch (e) {}
}
