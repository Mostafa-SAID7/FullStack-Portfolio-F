const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = 'src/data/projects';

function fixSummarySyntax(summaryText) {
  const lines = summaryText.split('\n');
  const fixedLines = [];
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();
    
    // If line has content, doesn't end with a comma, or structural character
    if (trimmed && !trimmed.endsWith(',') && !trimmed.endsWith('{') && !trimmed.endsWith('}') && !trimmed.endsWith(';')) {
      // Check if the next non-empty line starts a new property or closes the object
      let nextLineHasKey = false;
      for (let j = i + 1; j < lines.length; j++) {
        const nextTrimmed = lines[j].trim();
        if (nextTrimmed) {
          if (nextTrimmed.includes(':') || nextTrimmed.startsWith('}')) {
            nextLineHasKey = true;
          }
          break;
        }
      }
      
      if (nextLineHasKey) {
        line = line + ',';
      }
    }
    
    fixedLines.push(line);
  }
  
  return fixedLines.join('\n');
}

function processFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Find all summary blocks
  const summaryRegex = /const summary: ProjectSummary = \{([\s\S]+?)\};/g;
  let match;
  const summaryMatches = [];
  while ((match = summaryRegex.exec(content)) !== null) {
    summaryMatches.push(match);
  }

  if (summaryMatches.length === 0) {
    console.log(`Skipping ${path.basename(filePath)}: No summary found.`);
    return;
  }

  // Find the populated summary
  let populatedSummaryMatch = summaryMatches[0];
  for (const sumMatch of summaryMatches) {
    if (sumMatch[1].trim().length > 20) {
      populatedSummaryMatch = sumMatch;
      break;
    }
  }

  const rawSummary = populatedSummaryMatch[0];
  const fixedSummary = fixSummarySyntax(rawSummary);

  // Extract all export const declarations
  // This regex looks for 'export const <name> ...;' or similar blocks.
  // We'll use a slightly different approach: split by 'export const '
  const exports = [];
  const exportPattern = /(export const ([\s\S]+?)(?=\nexport (const|default)|\n*$))/g;
  
  // A safer approach to extract exports without cutting them incorrectly
  const uniqueExports = new Map();
  const allExportsRegex = /export const (\w+)[\s\S]*?(?=\nexport const |\nexport default |$)/g;
  
  let expMatch;
  while ((expMatch = allExportsRegex.exec(content)) !== null) {
      const name = expMatch[1];
      let expContent = expMatch[0].trim();
      if (!uniqueExports.has(name) || expContent.length > uniqueExports.get(name).length) {
          uniqueExports.set(name, expContent);
      }
  }

  const imports = `import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString, ProjectSummary
} from '@/types/project';`;

  const newContent = [
    imports,
    '',
    fixedSummary,
    '',
    ...Array.from(uniqueExports.values()),
    '',
    'export default summary;',
    ''
  ].join('\n');

  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`Fixed: ${path.basename(filePath)}`);
}

function run() {
  const fullPath = path.resolve(__dirname, '..', PROJECTS_DIR);
  if (!fs.existsSync(fullPath)) {
    console.log(`Directory not found: ${fullPath}`);
    return;
  }

  const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    processFile(path.join(fullPath, file));
  });
}

run();
