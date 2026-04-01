const fs = require('fs');
const path = require('path');

const projectsDir = path.join(__dirname, '..', 'src', 'data', 'projects');
const files = fs.readdirSync(projectsDir).filter(f => f.endsWith('.ts'));

// "techStack" is needed for filtering on the Projects page
const summaryFields = [
  "id", "slug", "title", "description", "image", "techStack", "categories", 
  "context", "status", "niche", "subNiche", "year", "featured", 
  "badge", "likes", "views", "comments"
];

function extractFieldBlock(objContent, name) {
  // Try to match the field directly from the raw content or from already refactored constants
  // For constants like `export const techStack = { ... };`
  const constMatch = new RegExp(`export const ${name}:?.*? = (.*?);`, 's').exec(objContent);
  if (constMatch) return constMatch[1].trim();

  // For object fields `name: { ... },`
  const pattern = new RegExp(`\\n\\s{2}${name}:\\s*(.*?)(?=\\n\\s{2}[a-zA-Z]+:|\\n\\};)`, 's');
  const match = objContent.match(pattern);
  if (match) {
    return match[1].trim().replace(/,$/, '');
  }
  return null;
}

function refactorFile(filename) {
  const filepath = path.join(projectsDir, filename);
  let content = fs.readFileSync(filepath, 'utf8');

  // If already refactored once, we still might need to move techStack back to summary
  const isRefactored = content.includes("const summary: ProjectSummary =");

  // Extract imports
  let imports = content.match(/import type \{.*?\} from '@\/types\/project';/s);
  imports = imports ? imports[0] : "";
  if (imports && !imports.includes("ProjectSummary")) {
    imports = imports.replace("LocalizedString", "LocalizedString, ProjectSummary");
  }

  let objContent = "";
  if (isRefactored) {
    // Extract fields from the summary and the individual exports
    const summaryMatch = content.match(/const summary: ProjectSummary = \{(.*?)\};/s);
    objContent = (summaryMatch ? summaryMatch[1] : "") + "\n" + content;
  } else {
    const projectMatch = content.match(/const project = \{(.*?)\};/s);
    if (!projectMatch) return;
    objContent = projectMatch[1];
  }
  
  const fieldsData = {};
  const allPossibleKeys = [...summaryFields, "longDescription", "techStack", "githubUrl", "liveUrl", "gallery", "workType", "architecture", "urls"];
  
  allPossibleKeys.forEach(key => {
    // Special handling for urls.github and urls.live if already refactored
    if (key === "githubUrl" && content.includes("github:")) {
       const m = content.match(/github:\s*"(.*?)"/);
       if (m) fieldsData[key] = `"${m[1]}"`;
    } else if (key === "liveUrl" && content.includes("live:")) {
       const m = content.match(/live:\s*"(.*?)"/);
       if (m) fieldsData[key] = `"${m[1]}"`;
    } else {
       const val = extractFieldBlock("\n" + objContent + "\n};", key);
       if (val) fieldsData[key] = val;
    }
  });

  let newContent = imports + "\n\n";
  newContent += "const summary: ProjectSummary = {\n";
  summaryFields.forEach(f => {
    const val = fieldsData[f];
    if (val) {
      newContent += `  ${f}: ${val}${val.endsWith(';') ? '' : ','}\n`;
    }
  });
  newContent = newContent.replace(/,(\s*\n)/g, '$1').replace(/\n\};/, ',\n};'); // fix trailing commas
  newContent = newContent.replace(/,,/g, ',');
  if (!newContent.endsWith("};\n\n")) newContent = newContent.trim() + "\n};\n\n";

  newContent += `export const longDescription: LocalizedString = ${fieldsData.longDescription || '{}'};\n\n`;
  newContent += `export const techStack: TechStack = ${fieldsData.techStack || '{}'};\n\n`;
  newContent += "export const urls = {\n";
  newContent += `  github: ${fieldsData.githubUrl || '""'},\n`;
  newContent += `  live: ${fieldsData.liveUrl || '""'},\n`;
  newContent += "};\n\n";
  newContent += `export const architecture: ArchitectureType = ${fieldsData.architecture || '"Layered"'};\n`;
  newContent += `export const workType: ProjectWorkType = ${fieldsData.workType || '"Initial"'};\n`;
  newContent += `export const gallery: string[] = ${fieldsData.gallery || '[]'};\n\n`;

  const featuresPart = content.split(/export const features/)[1];
  if (featuresPart) {
    newContent += "export const features" + featuresPart;
  }
  
  // Cleanup
  newContent = newContent.replace(/export const summary: ProjectSummary =/g, ""); // dedupe
  if (newContent.includes("export default project;")) {
    newContent = newContent.replace("export default project;", "export default summary;");
  } else if (!newContent.includes("export default summary;")) {
    newContent += "\nexport default summary;\n";
  }

  // Final hack to fix the "summary: ProjectSummary" duplication if it happened
  newContent = newContent.replace(/const summary: ProjectSummary = \s*summary: ProjectSummary =/g, "const summary: ProjectSummary =");

  fs.writeFileSync(filepath, newContent);
  console.log(`Refactored ${filename}`);
}

files.forEach(refactorFile);
