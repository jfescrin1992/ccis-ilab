const fs = require('fs');
const glob = require('glob');

const files = glob.sync('src/**/*.tsx');
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let newContent = content.replace(/divide-\[\#222\]/g, 'divide-gray-200');
  newContent = newContent.replace(/divide-\[\#1A1A1A\]/g, 'divide-gray-200');
  if (content !== newContent) {
    fs.writeFileSync(file, newContent, 'utf8');
  }
});
