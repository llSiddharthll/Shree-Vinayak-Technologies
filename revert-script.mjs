import fs from 'fs';
import path from 'path';

const dir = './src';

const replacements = [
  // Revert dark mode
  { search: /text-zinc-900 dark:text-white/g, replace: 'text-white' },
  { search: /text-zinc-800 dark:text-zinc-200/g, replace: 'text-zinc-200' },
  { search: /text-zinc-700 dark:text-zinc-300/g, replace: 'text-zinc-300' },
  { search: /text-zinc-600 dark:text-zinc-400/g, replace: 'text-zinc-400' },
  { search: /text-zinc-500 dark:text-zinc-500/g, replace: 'text-zinc-500' },
  
  { search: /bg-zinc-50 dark:bg-\[\#07070b\]/g, replace: 'bg-[#07070b]' },
  { search: /bg-zinc-100 dark:bg-\[\#050508\]/g, replace: 'bg-[#050508]' },
  { search: /bg-white dark:bg-\[\#030305\]/g, replace: 'bg-[#030305]' },
  
  { search: /bg-zinc-100 dark:bg-white\/5/g, replace: 'bg-white/5' },
  { search: /bg-zinc-200 dark:bg-white\/10/g, replace: 'bg-white/10' },
  { search: /bg-zinc-100\/80 dark:bg-black\/40/g, replace: 'bg-black/40' },
  { search: /bg-white\/80 dark:bg-black\/60/g, replace: 'bg-black/60' },

  { search: /border-zinc-200 dark:border-white\/5/g, replace: 'border-white/5' },
  { search: /border-zinc-200 dark:border-white\/10/g, replace: 'border-white/10' },
  { search: /border-zinc-300 dark:border-white\/20/g, replace: 'border-white/20' },
  
  { search: /glass-card dark:glass-card-dark/g, replace: 'glass-card' },
  { search: /glass-input dark:glass-input-dark/g, replace: 'glass-input' },

  // Revert Bhagwa colors back to Cyan/Blue
  { search: /#ff9933/g, replace: '#00d2ff' },
  { search: /#cc5500/g, replace: '#3a7bd5' },
  { search: /255, 153, 51/g, replace: '0, 210, 255' },
  { search: /255,153,51/g, replace: '0,210,255' },
  { search: /204, 85, 0/g, replace: '58, 123, 213' },
  
  // Reverting specific tailwind status colors from server UI
  { search: /text-orange-400/g, replace: 'text-blue-400' },
  { search: /bg-orange-400/g, replace: 'bg-blue-400' },
  { search: /text-amber-400/g, replace: 'text-emerald-400' },
  { search: /bg-amber-400/g, replace: 'bg-emerald-400' },
  { search: /bg-orange-500/g, replace: 'bg-green-500' },
  { search: /border-orange-500\/20/g, replace: 'border-green-500/20' },
  { search: /to-amber-400/g, replace: 'to-cyan-400' },

  // Reverting Services specific colors mapped to orange
  { search: /from-orange-600/g, replace: 'from-[#10b981]' },
  { search: /to-red-700/g, replace: 'to-[#047857]' },
  { search: /bg-orange-600/g, replace: 'bg-[#10b981]' },
  { search: /from-amber-500/g, replace: 'from-[#3b82f6]' },
  { search: /to-orange-700/g, replace: 'to-[#1d4ed8]' },
  { search: /bg-amber-500/g, replace: 'bg-[#3b82f6]' },
  { search: /from-red-500/g, replace: 'from-[#f43f5e]' },
  { search: /to-orange-800/g, replace: 'to-[#be123c]' },
  { search: /bg-red-500/g, replace: 'bg-[#f43f5e]' },
  { search: /from-orange-500/g, replace: 'from-[#a855f7]' },
  { search: /to-amber-700/g, replace: 'to-[#7e22ce]' },
  { search: /bg-orange-500/g, replace: 'bg-[#a855f7]' }
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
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
console.log('Revert script complete.');
