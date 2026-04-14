const fs = require('fs');
const file = 'src/components/TransactionLogs.tsx';
let content = fs.readFileSync(file, 'utf8');
content = content.replace(/hover:text-white hover:bg-gray-100/g, 'hover:text-gray-900 hover:bg-gray-100');
fs.writeFileSync(file, content, 'utf8');
