const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = 'src/data/projects';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Regex to match the complete correct summary block at the top
  // It looks for const summary: ProjectSummary = { ... };
  // We match the one that HAS content (not just empty braces optionally with whitespace)
  const summaryMatches = content.match(/const summary: ProjectSummary = \{[\s\S]+?\};/g);
  if (!summaryMatches || summaryMatches.length < 2) return;

  // The first one is usually the good one
  const correctSummary = summaryMatches[0];

  // Logic to find the start of the heavy details (the second part of the file)
  // Split by the start of the second summary block (which we know is empty or near-empty)
  const parts = content.split(/const summary: ProjectSummary = \{\s*?\};/);
  if (parts.length < 2) {
    // Try another variation with a newline
    const parts2 = content.split(/const summary: ProjectSummary = \{\s*?\n\s*?\};/);
    if (parts2.length < 2) return;
    var exportsContent = parts2[1];
  } else {
    var exportsContent = parts[1];
  }
  
  if (!exportsContent) {
    console.log(`Skipping ${path.basename(filePath)}: No heavy details found.`);
    return;
  }

  // Get first set of imports
  const importsMatch = content.match(/import type \{[\s\S]+?\} from '@\/types\/project';/);
  const imports = importsMatch ? importsMatch[0] : '';

  const newContent = `${imports}\n\n${correctSummary}\n\n${exportsContent.trim()}\n\nexport default summary;\n`;

  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`Fixed: ${path.basename(filePath)}`);
}

function run() {
  const fullPath = path.resolve(__dirname, '..', PROJECTS_DIR);
  if (!fs.existsSync(fullPath)) return;

  const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    fixFile(path.join(fullPath, file));
  });
  console.log('Cleanup complete!');
}

run();
