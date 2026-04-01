const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = 'src/data/projects';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Strip ALL import statements related to types
  content = content.replace(/import type\s*\{[\s\S]*?\}\s*from\s*'@\/types\/project';/g, '');

  // Strip ALL `const summary: ProjectSummary = {` and `}` related to the summary
  // We'll extract only the core properties
  let idMatch = content.match(/id:\s*\d+,?/);
  if (!idMatch) {
    idMatch = content.match(/id:\s*\d+/);
  }

  if (!idMatch) return;

  const idStartIdx = idMatch.index;

  // Find where the summary ends. It ends before `export const` or before a second `import type` or `const summary:`
  let summaryEndIdx = content.indexOf('export const', idStartIdx);
  if (summaryEndIdx === -1) {
    summaryEndIdx = content.length;
  }

  // Also check if there's a rogue `const summary:` inside
  let nextSummaryIdx = content.indexOf('const summary:', idStartIdx);
  if (nextSummaryIdx !== -1 && nextSummaryIdx < summaryEndIdx) {
    summaryEndIdx = nextSummaryIdx;
  }

  let summaryPropsRaw = content.substring(idStartIdx, summaryEndIdx);

  // Clean up any remaining junk from summaryPropsRaw like '};'
  summaryPropsRaw = summaryPropsRaw.replace(/};/g, '').trim();

  // Add commas
  let summaryLines = summaryPropsRaw.split('\n').map(l => l.trimRight());
  for (let i = 0; i < summaryLines.length; i++) {
    let line = summaryLines[i];
    let trimmed = line.trim();
    if (trimmed && !trimmed.endsWith(',') && !trimmed.endsWith('{') && !trimmed.endsWith('[') && !trimmed.endsWith('}') && !trimmed.endsWith(']') && !trimmed.startsWith('//')) {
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

  let finalSummaryProps = summaryLines.join('\n');
  finalSummaryProps = finalSummaryProps.replace(/} satisfies TechStack/g, '} satisfies TechStack,');
  // Ensure the last property before closing } doesn't have syntax issue.

  const fixedSummary = `const summary: ProjectSummary = {\n  ${finalSummaryProps}\n};`;

  // Extract exports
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
  console.log(`Fixed properly: ${path.basename(filePath)}`);
}

function run() {
  const fullPath = path.resolve(__dirname, '..', PROJECTS_DIR);
  if (!fs.existsSync(fullPath)) return;

  const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    fixFile(path.join(fullPath, file));
  });
}

run();
