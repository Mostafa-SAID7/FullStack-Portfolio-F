import fs from 'fs';
import path from 'path';

const projectsDir = 'c:/Users/Memo/Desktop/Projects/Pulls/portfolio-new/artifacts/portfolio/src/data/projects';
const projectFiles = fs.readdirSync(projectsDir).filter(f => f.endsWith('.ts'));

console.log(`Analyzing ${projectFiles.length} project files...`);

projectFiles.forEach(file => {
  const filePath = path.join(projectsDir, file);
  const content = fs.readFileSync(filePath, 'utf-8');
  let issues = [];

  // 1. Check for ProjectPhase import
  if (content.includes('ProjectPhase')) {
    issues.push('Imports/Uses ProjectPhase');
  }

  // 2. Check for phase as string
  if (content.match(/phase:\s*['"][^'"]*['"]/)) {
    issues.push('Phase is a string');
  }

  // 3. Check for techStack satisfy
  if (!content.includes('satisfies TechStack')) {
    issues.push('Missing "satisfies TechStack"');
  }

  // 4. Check for architecture casting
  if (!content.includes('as ArchitectureType')) {
    issues.push('Missing "as ArchitectureType"');
  }

  if (issues.length > 0) {
    console.log(`[${file}] ${issues.join(', ')}`);
  }
});
