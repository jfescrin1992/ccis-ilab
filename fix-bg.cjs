const fs = require('fs');
const files = ['src/components/QRScannerModal.tsx', 'src/components/FaceRegistrationModal.tsx'];
files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/bg-\[\#333\]/g, 'bg-gray-300');
  fs.writeFileSync(file, content, 'utf8');
});
