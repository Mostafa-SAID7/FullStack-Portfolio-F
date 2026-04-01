const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = 'src/data/projects';

function fixFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');

  // Find the start of the first summary
  const summaryStartIdx = content.indexOf('const summary: ProjectSummary = {');
  if (summaryStartIdx === -1) return;

  // Find the start of the second imports or the second summary block
  let secondImportIdx = content.indexOf('import type', summaryStartIdx);
  if (secondImportIdx === -1) {
    secondImportIdx = content.indexOf('const summary:', summaryStartIdx + 30);
  }

  let rawSummaryContent = '';
  if (secondImportIdx !== -1) {
    rawSummaryContent = content.substring(summaryStartIdx, secondImportIdx);
  } else {
    // try to find where the exports begin
    const firstExportIdx = content.indexOf('\nexport const ', summaryStartIdx);
    if (firstExportIdx !== -1) {
      rawSummaryContent = content.substring(summaryStartIdx, firstExportIdx);
    } else {
      rawSummaryContent = content.substring(summaryStartIdx);
    }
  }

  // Clean up the raw summary content
  let summaryLines = rawSummaryContent.split('\n').map(l => l.trimRight());
  
  // Remove trailing '};' or empty lines at the end because we'll reconstruct it
  while (summaryLines.length > 0 && 
         (summaryLines[summaryLines.length - 1].trim() === '' || 
          summaryLines[summaryLines.length - 1].trim() === '};' ||
          summaryLines[summaryLines.length - 1].trim() === '}')) {
    summaryLines.pop();
  }

  // Add commas to lines that need them
  for (let i = 1; i < summaryLines.length; i++) {
    let line = summaryLines[i];
    let trimmed = line.trim();
    if (trimmed && !trimmed.endsWith(',') && !trimmed.endsWith('{') && !trimmed.endsWith('[') && !trimmed.endsWith('}') && !trimmed.endsWith(']') && !trimmed.startsWith('//')) {
      // Look ahead to see if there's another property
      let hasNext = false;
      for (let j = i + 1; j < summaryLines.length; j++) {
        if (summaryLines[j].trim()) {
           if (summaryLines[j].includes(':') || summaryLines[j].trim().startsWith('}')) {
             hasNext = true;
           }
           break;
        }
      }
      if (hasNext) {
        summaryLines[i] = line + ',';
      }
    }
  }

  let fixedSummary = summaryLines.join('\n') + '\n};';

  // Make sure satisfies TechStack has a comma if needed
  fixedSummary = fixedSummary.replace(/} satisfies TechStack/g, '} satisfies TechStack,');

  // Extract all export const declarations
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
  console.log(`Re-Fixed: ${path.basename(filePath)}`);
}

function run() {
  const fullPath = path.resolve(__dirname, '..', PROJECTS_DIR);
  if (!fs.existsSync(fullPath)) {
    console.log(`Directory not found: ${fullPath}`);
    return;
  }

  const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    fixFile(path.join(fullPath, file));
  });
}

run();
