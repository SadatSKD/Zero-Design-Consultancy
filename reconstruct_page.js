const fs = require('fs');
const cp = require('child_process');

// 1. Get the original page.tsx from HEAD (the boilerplate)
const originalBoilerplate = cp.execSync('git show HEAD:src/app/page.tsx', { encoding: 'utf8' });

// 2. Read transcript.jsonl
const transcriptPath = 'C:/Users/sadat/.gemini/antigravity/brain/789b37ea-4f11-49d1-a406-d8972e35d555/.system_generated/logs/transcript.jsonl';
if (!fs.existsSync(transcriptPath)) {
  console.error('Transcript not found at:', transcriptPath);
  process.exit(1);
}

const lines = fs.readFileSync(transcriptPath, 'utf8').trim().split('\n');
let currentContent = originalBoilerplate;

console.log('Starting replay...');

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (!line) continue;
  
  let data;
  try {
    data = JSON.parse(line);
  } catch (e) {
    continue;
  }
  
  // We only replay edits that happened BEFORE step 2030 (the "show upto 6 projects" request step)
  if (data.step_index >= 2030) {
    continue;
  }
  
  if (!data.tool_calls) continue;
  
  for (let tc of data.tool_calls) {
    if (tc.name === 'replace_file_content' || tc.name === 'multi_replace_file_content') {
      const targetFile = tc.args.TargetFile;
      if (!targetFile || !targetFile.toLowerCase().includes('page.tsx') || targetFile.toLowerCase().includes('admin') || targetFile.toLowerCase().includes('portfolio/page.tsx')) {
        continue;
      }
      
      console.log(`Step ${data.step_index}: ${tc.name} on ${targetFile}`);
      
      let chunks = [];
      if (tc.name === 'replace_file_content') {
        chunks = [tc.args];
      } else {
        chunks = tc.args.ReplacementChunks || [];
      }
      
      for (let chunk of chunks) {
        const target = chunk.TargetContent;
        const replacement = chunk.ReplacementContent;
        
        if (!currentContent.includes(target)) {
          console.warn(`WARNING: Step ${data.step_index} target content not found!`);
          // Let's print a small slice of target to inspect
          console.warn(`Target snippet: ${target.substring(0, 100)}...`);
          
          // Let's try matching with normalized line endings
          const normalizedContent = currentContent.replace(/\r\n/g, '\n');
          const normalizedTarget = target.replace(/\r\n/g, '\n');
          if (normalizedContent.includes(normalizedTarget)) {
            console.log('Matched with normalized line endings!');
            currentContent = normalizedContent.replace(normalizedTarget, replacement.replace(/\r\n/g, '\n'));
          } else {
            console.error('ERROR: Could not match even after normalization!');
          }
        } else {
          currentContent = currentContent.replace(target, replacement);
        }
      }
    }
  }
}

fs.writeFileSync('reconstructed_page.tsx', currentContent, 'utf8');
console.log('Done! Written reconstructed_page.tsx');
