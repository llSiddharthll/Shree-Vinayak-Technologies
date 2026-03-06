import fs from 'fs';
import path from 'path';

const dir = './src';

// We replace existing utility classes prioritizing dark variations
// and mapping them to standard tailwind prefixes.
// We must be careful not to double replace.

const replacements = [
  // text colors
  { search: /\btext-white\b(?! dark:)/g, replace: 'text-zinc-900 dark:text-white' },
  { search: /\btext-zinc-200\b(?! dark:)/g, replace: 'text-zinc-800 dark:text-zinc-200' },
  { search: /\btext-zinc-300\b(?! dark:)/g, replace: 'text-zinc-700 dark:text-zinc-300' },
  { search: /\btext-zinc-400\b(?! dark:)/g, replace: 'text-zinc-600 dark:text-zinc-400' },
  { search: /\btext-zinc-500\b(?! dark:)/g, replace: 'text-zinc-500 dark:text-zinc-500' },

  // backgrounds
  { search: /\bbg-\[\#07070b\](?! dark:)/g, replace: 'bg-zinc-50 dark:bg-[#07070b]' },
  { search: /\bbg-\[\#050508\](?! dark:)/g, replace: 'bg-zinc-100 dark:bg-[#050508]' },
  { search: /\bbg-\[\#030305\](?! dark:)/g, replace: 'bg-white dark:bg-[#030305]' },
  
  // translucents
  { search: /\bbg-white\/5\b(?! dark:)/g, replace: 'bg-zinc-100 dark:bg-white/5' },
  { search: /\bbg-white\/10\b(?! dark:)/g, replace: 'bg-zinc-200 dark:bg-white/10' },
  { search: /\bbg-black\/40\b(?! dark:)/g, replace: 'bg-zinc-100/80 dark:bg-black/40' },
  { search: /\bbg-black\/60\b(?! dark:)/g, replace: 'bg-white/80 dark:bg-black/60' },

  // borders
  { search: /\bborder-white\/5\b(?! dark:)/g, replace: 'border-zinc-200 dark:border-white/5' },
  { search: /\bborder-white\/10\b(?! dark:)/g, replace: 'border-zinc-200 dark:border-white/10' },
  { search: /\bborder-white\/20\b(?! dark:)/g, replace: 'border-zinc-300 dark:border-white/20' },
  
  // specific components
  { search: /\bglass-card\b/g, replace: 'glass-card dark:glass-card-dark' }, // need to add glass-card-dark to css
  { search: /\bglass-input\b/g, replace: 'glass-input dark:glass-input-dark' },
];

function processDirectory(directory) {
  const files = fs.readdirSync(directory);
  
  for (const file of files) {
    const fullPath = path.join(directory, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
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
console.log('Done mapping dark and light class variables.');
