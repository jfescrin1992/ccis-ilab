const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Backgrounds
  content = content.replace(/bg-\[\#0A0A0A\]/g, 'bg-gray-50');
  content = content.replace(/bg-\[\#141414\]/g, 'bg-white');
  content = content.replace(/bg-\[\#0D0D0D\]/g, 'bg-gray-50');
  content = content.replace(/bg-\[\#1A1A1A\]/g, 'bg-gray-100');
  content = content.replace(/bg-\[\#222\]/g, 'bg-gray-200');
  
  // Borders
  content = content.replace(/border-\[\#222\]/g, 'border-gray-200');
  content = content.replace(/border-\[\#333\]/g, 'border-gray-300');
  content = content.replace(/border-\[\#1A1A1A\]/g, 'border-gray-200');
  
  // Colors (Blue to Green)
  content = content.replace(/bg-blue-/g, 'bg-green-');
  content = content.replace(/text-blue-/g, 'text-green-');
  content = content.replace(/border-blue-/g, 'border-green-');
  content = content.replace(/shadow-blue-/g, 'shadow-green-');
  content = content.replace(/ring-blue-/g, 'ring-green-');
  content = content.replace(/accent-blue-/g, 'accent-green-');
  content = content.replace(/from-blue-/g, 'from-green-');
  content = content.replace(/to-blue-/g, 'to-green-');
  
  // Text colors
  // We need to change text-white to text-gray-900 EXCEPT when it's on a colored background like bg-green-600, bg-red-500, etc.
  // Actually, a simpler way is to change text-white to text-gray-900 everywhere, 
  // then change it back to text-white if it's next to bg-green-600, bg-red-600, etc.
  // Let's just do a smart replace:
  // If we see `text-white`, we check if the same line has `bg-green-`, `bg-red-`, `bg-amber-`, `bg-purple-`, `bg-yellow-`, `bg-gray-500`, `bg-gray-600`, `bg-gray-900`, `bg-black`.
  // If not, we replace it with `text-gray-900`.
  
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('text-white')) {
      const hasColoredBg = /bg-(green|red|amber|purple|yellow|gray|black|emerald|orange)-(500|600|700|800|900)/.test(lines[i]) || /bg-black/.test(lines[i]);
      if (!hasColoredBg) {
        lines[i] = lines[i].replace(/text-white/g, 'text-gray-900');
      }
    }
    
    // Also change text-gray-400 to text-gray-600 for better contrast on light backgrounds
    lines[i] = lines[i].replace(/text-gray-400/g, 'text-gray-600');
    // Change text-gray-300 to text-gray-700
    lines[i] = lines[i].replace(/text-gray-300/g, 'text-gray-700');
  }
  content = lines.join('\n');
  
  fs.writeFileSync(file, content, 'utf8');
});

console.log('Theme updated successfully!');
