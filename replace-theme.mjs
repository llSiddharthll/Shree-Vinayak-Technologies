import fs from 'fs';
import path from 'path';

const dir = './src';

const replacements = [
  { search: /#00d2ff/g, replace: '#ff9933' }, // Bhagwa
  { search: /#3a7bd5/g, replace: '#cc5500' }, // Darker orange
  { search: /0, 210, 255/g, replace: '255, 153, 51' },
  { search: /0,210,255/g, replace: '255,153,51' },
  { search: /58, 123, 213/g, replace: '204, 85, 0' },
  { search: /from-\[\#00d2ff\]/g, replace: 'from-[#ff9933]' },
  { search: /to-\[\#3a7bd5\]/g, replace: 'to-[#cc5500]' },
  { search: /bg-\[\#00d2ff\]/g, replace: 'bg-[#ff9933]' },
  { search: /text-\[\#00d2ff\]/g, replace: 'text-[#ff9933]' },
  { search: /border-\[\#00d2ff\]/g, replace: 'border-[#ff9933]' },
  { search: /ring-\[\#00d2ff\]/g, replace: 'ring-[#ff9933]' },
  { search: /from-blue-500/g, replace: 'from-orange-500' },
  { search: /to-cyan-500/g, replace: 'to-amber-500' },
  { search: /from-purple-500/g, replace: 'from-amber-600' },
  { search: /to-pink-500/g, replace: 'to-orange-500' },
  { search: /from-red-500/g, replace: 'from-orange-600' },
  { search: /to-orange-500/g, replace: 'to-amber-600' },
  { search: /from-green-500/g, replace: 'from-red-500' },
  { search: /to-emerald-500/g, replace: 'to-orange-500' },
  { search: /from-indigo-500/g, replace: 'from-amber-500' },
  { search: /to-blue-500/g, replace: 'to-red-500' },
  { search: /from-amber-500/g, replace: 'from-orange-500' },
  { search: /to-yellow-500/g, replace: 'to-amber-500' },
  { search: /text-blue-400/g, replace: 'text-orange-400' },
  { search: /bg-blue-400/g, replace: 'bg-orange-400' },
  { search: /text-emerald-400/g, replace: 'text-amber-400' },
  { search: /bg-emerald-400/g, replace: 'bg-amber-400' },
  { search: /text-green-400/g, replace: 'text-orange-400' },
  { search: /bg-green-400/g, replace: 'bg-orange-400' },
  { search: /bg-green-500/g, replace: 'bg-orange-500' },
  { search: /border-green-500\/20/g, replace: 'border-orange-500/20' },
  { search: /to-cyan-400/g, replace: 'to-amber-400' },
  { search: /from-\[\#10b981\]/g, replace: 'from-orange-600' },
  { search: /to-\[\#047857\]/g, replace: 'to-red-700' },
  { search: /bg-\[\#10b981\]/g, replace: 'bg-orange-600' },
  { search: /from-\[\#3b82f6\]/g, replace: 'from-amber-500' },
  { search: /to-\[\#1d4ed8\]/g, replace: 'to-orange-700' },
  { search: /bg-\[\#3b82f6\]/g, replace: 'bg-amber-500' },
  { search: /from-\[\#f43f5e\]/g, replace: 'from-red-500' },
  { search: /to-\[\#be123c\]/g, replace: 'to-orange-800' },
  { search: /bg-\[\#f43f5e\]/g, replace: 'bg-red-500' },
  { search: /from-\[\#a855f7\]/g, replace: 'from-orange-500' },
  { search: /to-\[\#7e22ce\]/g, replace: 'to-amber-700' },
  { search: /bg-\[\#a855f7\]/g, replace: 'bg-orange-500' }
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let original = content;
      
      for (const { search, replace } of replacements) {
        content = content.replace(search, replace);
      }
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory(dir);
console.log('Done.');
