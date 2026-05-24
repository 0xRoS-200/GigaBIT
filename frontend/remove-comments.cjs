const fs = require('fs');
const path = require('path');
const decomment = require('decomment');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.js') || file.endsWith('.jsx')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk(path.join(__dirname, 'src'));

let removedCount = 0;
files.forEach(file => {
  try {
    const code = fs.readFileSync(file, 'utf8');
    const noComments = code
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|\s)\/\/.*$/gm, '$1');
    if (code !== noComments) {
      fs.writeFileSync(file, noComments, 'utf8');
      removedCount++;
    }
  } catch (e) {
    console.error(`Error processing ${file}:`, e.message);
  }
});

console.log(`Successfully removed comments from ${removedCount} files.`);
