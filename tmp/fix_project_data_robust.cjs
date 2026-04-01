const fs = require('fs');
const path = require('path');

const PROJECTS_DIR = 'src/data/projects';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. Extract the good summary (the one with data)
  // We look for a match that has more than just an empty object.
  const summaryMatches = content.match(/const summary: ProjectSummary = \{[\s\S]+?\};/g);
  if (!summaryMatches) return;

  const correctSummary = summaryMatches.find(s => s.length > 50) || summaryMatches[0];

  // 2. Extract all other exports
  const longDescMatch = content.match(/export const longDescription: LocalizedString = \{[\s\S]+?\};/);
  const techStackMatch = content.match(/export const techStack: TechStack = \{[\s\S]+?\};/);
  const urlsMatch = content.match(/export const urls = \{[\s\S]+?\};/);
  const architectureMatch = content.match(/export const architecture: ArchitectureType = ".+?";/);
  const workTypeMatch = content.match(/export const workType: ProjectWorkType = ".+?";/);
  const galleryMatch = content.match(/export const gallery: string\[\] = \[[\s\S]+?\];/);
  const featuresMatch = content.match(/export const features: LocalizedString\[\] = \[[\s\S]+?\];/);
  const changelogMatch = content.match(/export const changelog: \{[\s\S]+?\}\[\] = \[[\s\S]+?\];/);
  const updatesMatch = content.match(/export const updates: \{[\s\S]+?\}\[\] = \[[\s\S]+?\];/);
  const wireframeMatch = content.match(/export const wireframe = \{[\s\S]+?\};/);

  // 3. Reconstruct the file
  const imports = `import type {
  ArchitectureType, ProjectStatus, ProjectWorkType,
  ProjectContext, ProjectCategory, ProjectNiche, TechStack, LocalizedString, ProjectSummary
} from '@/types/project';`;

  const parts = [
    imports,
    correctSummary,
    longDescMatch ? longDescMatch[0] : '',
    techStackMatch ? techStackMatch[0] : '',
    urlsMatch ? urlsMatch[0] : '',
    architectureMatch ? architectureMatch[0] : '',
    workTypeMatch ? workTypeMatch[0] : '',
    galleryMatch ? galleryMatch[0] : '',
    featuresMatch ? featuresMatch[0] : '',
    changelogMatch ? changelogMatch[0] : '',
    updatesMatch ? updatesMatch[0] : '',
    wireframeMatch ? wireframeMatch[0] : '',
    'export default summary;'
  ];

  const newContent = parts.filter(p => p !== '').join('\n\n') + '\n';

  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log(`Reconstructed and Fixed: ${path.basename(filePath)}`);
}

function run() {
  const fullPath = path.resolve(__dirname, '..', PROJECTS_DIR);
  if (!fs.existsSync(fullPath)) return;

  const files = fs.readdirSync(fullPath).filter(f => f.endsWith('.ts'));
  files.forEach(file => {
    fixFile(path.join(fullPath, file));
  });
  console.log('Final Cleanup complete!');
}

run();
