const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = 'src/data/projects';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Remove the problematic duplicated block: `import type { ... } const summary: ... {};`
  // The corrupted block always starts with `import type` and ends with `};` right before the first `export const`
  
  // Find "comments: \d+" to locate the end of the good summary object
  const commentsMatch = content.match(/comments:\s*\d+/);
  if (!commentsMatch) {
    console.log(`No comments line found in ${path.basename(filePath)}`);
    return;
  }
  
  const endOfGoodSummaryIdx = commentsMatch.index + commentsMatch[0].length;
  
  // Find first export const which is where the good bottom part starts
  const firstExportIdx = content.indexOf('export const', endOfGoodSummaryIdx);
  if (firstExportIdx === -1) {
    console.log(`No export const found in ${path.basename(filePath)}`);
    return;
  }
  
  const originalTop = content.substring(0, endOfGoodSummaryIdx);
  const bottom = content.substring(firstExportIdx);
  
  // 2. Fix commas in the top part (the good summary object)
  const lines = originalTop.split('\n');
  let fixedTop = '';
  
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();
    
    // Check if this line needs a comma
    // Conditions where we don't add a comma:
    // - empty line
    // - line already ends with a comma
    // - line ends with { or [
    // - line starts with import or is an import block
    // - line is the `const summary: ProjectSummary = {` line
    
    if (trimmed === '' || 
        trimmed.endsWith(',') || 
        trimmed.endsWith('{') || 
        trimmed.endsWith('[') ||
        trimmed.startsWith('import ') ||
        trimmed.startsWith('} from ') ||
        trimmed.startsWith('ArchitectureType') ||
        trimmed.startsWith('ProjectContext') ||
        trimmed.startsWith('const summary:') ||
        trimmed.startsWith('//')) {
      fixedTop += line + '\n';
      continue;
    }
    
    // For anything else inside the object, it usually needs a comma.
    // However, if the very next non-empty line closes something (like '}' or ']'), typically inside standard JSON you don't *need* a comma, but in TS it's fine to have trailing commas and it's safer to always add them.
    // We shouldn't add a comma if this line *is* the `comments: 0` line? Actually we don't want to add a comma there since it's the last property, but adding it doesn't hurt TS.
    
    fixedTop += line + ',\n';
  }
  
  // Clean up any extra newlines at the end of fixedTop
  fixedTop = fixedTop.trimEnd();
  
  // Add exactly ONE close bracket and semicolon for the summary object
  fixedTop += '\n};\n\n';
  
  // Recombine with the bottom exports and the default export
  const newContent = fixedTop + bottom + '\nexport default summary;\n';
  
  // Make sure we didn't add double default exports. If the bottom already had it, fix it.
  let finalContent = newContent.replace(/(export default summary;[\s\n]*)+$/g, 'export default summary;\n');
  
  fs.writeFileSync(filePath, finalContent, 'utf8');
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
