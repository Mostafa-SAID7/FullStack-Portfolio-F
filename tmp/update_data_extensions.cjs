const fs = require('fs');
const path = require('path');

const TARGET_DIRS = ['src/data', 'src/pages', 'src/components'];

function updateExtensions(dir) {
  const fullPath = path.resolve(__dirname, '..', dir);
  if (!fs.existsSync(fullPath)) return;

  const entries = fs.readdirSync(fullPath, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(fullPath, entry.name);
    if (entry.isDirectory()) {
      updateExtensions(path.join(dir, entry.name));
    } else if (entry.isFile() && /\.(ts|tsx|js|jsx)$/i.test(entry.name)) {
      let content = fs.readFileSync(entryPath, 'utf8');
      const original = content;
      
      // Replace extensions in strings
      content = content.replace(/\.(png|jpg|jpeg)(['"`\s])/gi, '.webp$2');
      
      if (content !== original) {
        console.log(`Updated extensions in: ${entry.name}`);
        fs.writeFileSync(entryPath, content, 'utf8');
      }
    }
  }
}

async function run() {
  for (const dir of TARGET_DIRS) {
    console.log(`Processing directory: ${dir}`);
    updateExtensions(dir);
  }
  console.log('Update complete!');
}

run();
