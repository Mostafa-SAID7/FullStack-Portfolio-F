const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const DIRS = [
  'public/projects',
  'public/education',
  'public/clients',
  'public/backgrounds',
  'public/icons'
];

async function convertDir(dir) {
  const fullPath = path.resolve(__dirname, '..', dir);
  if (!fs.existsSync(fullPath)) return;

  const entries = fs.readdirSync(fullPath, { withFileTypes: true });

  for (const entry of entries) {
    const entryPath = path.join(fullPath, entry.name);
    if (entry.isDirectory()) {
      await convertDir(path.join(dir, entry.name));
    } else if (entry.isFile() && /\.(png|jpg|jpeg)$/i.test(entry.name)) {
      const outputName = entry.name.replace(/\.(png|jpg|jpeg)$/i, '.webp');
      const outputPath = path.join(fullPath, outputName);

      console.log(`Converting ${entry.name} -> ${outputName}`);
      try {
        await sharp(entryPath)
          .webp({ quality: 80 })
          .toFile(outputPath);
        
        // Delete original only if conversion was successful and it's not the same file
        if (entryPath !== outputPath) {
          fs.unlinkSync(entryPath);
        }
      } catch (err) {
        console.error(`Error converting ${entry.name}:`, err.message);
      }
    }
  }
}

async function run() {
  for (const dir of DIRS) {
    console.log(`Processing directory: ${dir}`);
    await convertDir(dir);
  }
  console.log('Conversion complete!');
}

run();
