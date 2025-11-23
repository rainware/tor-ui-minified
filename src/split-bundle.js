#!/usr/bin/env node
/**
 * Split webpack bundle into individual module files
 */

const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const modulesDir = path.join(srcDir, 'modules');
const appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');

// Create directories
['modules', 'components', 'store', 'services', 'crypto', 'utils'].forEach(dir => {
  const dirPath = path.join(srcDir, dir);
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath);
});

// Split by webpack module pattern
// Format: number: function(e, c, t) { ... }
function splitWebpackModules(content) {
  const modules = new Map();

  // Find all module definitions
  const moduleRegex = /(\d+):\s*function\s*\(\s*([a-z],?\s*)+\)\s*\{/g;
  let match;
  const positions = [];

  while ((match = moduleRegex.exec(content)) !== null) {
    positions.push({
      id: match[1],
      start: match.index
    });
  }

  console.log(`Found ${positions.length} module definitions`);

  // Extract each module
  for (let i = 0; i < positions.length && i < 500; i++) {
    const start = positions[i].start;
    const end = positions[i + 1] ? positions[i + 1].start : content.length;

    // Find the actual end by counting braces
    let braceCount = 0;
    let moduleEnd = start;
    let inString = false;
    let stringChar = '';

    for (let j = start; j < end && j < start + 100000; j++) {
      const char = content[j];
      const prevChar = j > 0 ? content[j - 1] : '';

      // Handle strings
      if ((char === '"' || char === "'" || char === '`') && prevChar !== '\\') {
        if (!inString) {
          inString = true;
          stringChar = char;
        } else if (char === stringChar) {
          inString = false;
        }
      }

      if (!inString) {
        if (char === '{') braceCount++;
        if (char === '}') {
          braceCount--;
          if (braceCount === 0) {
            moduleEnd = j + 1;
            break;
          }
        }
      }
    }

    const moduleContent = content.substring(start, moduleEnd);
    modules.set(positions[i].id, moduleContent);
  }

  return modules;
}

// Identify module content type
function categorizeModule(content, id) {
  const lower = content.toLowerCase();

  // Crypto/ZK related
  if (lower.includes('snark') || lower.includes('groth16') || lower.includes('poseidon') || lower.includes('mimcsponge')) {
    return { category: 'crypto', name: `zksnark_${id}` };
  }
  if (lower.includes('merkle') || lower.includes('tree')) {
    return { category: 'crypto', name: `merkle_${id}` };
  }

  // Web3/Ethers
  if (lower.includes('ethers') || lower.includes('provider') || lower.includes('signer')) {
    return { category: 'services', name: `ethers_${id}` };
  }
  if (lower.includes('web3') || lower.includes('contract')) {
    return { category: 'services', name: `web3_${id}` };
  }

  // Vue components
  if (content.includes('render:') && content.includes('staticRenderFns')) {
    return { category: 'components', name: `component_${id}` };
  }

  // Vuex store
  if (lower.includes('mapstate') || lower.includes('mapmutations') || lower.includes('vuex')) {
    return { category: 'store', name: `store_${id}` };
  }

  // Tornado specific
  if (lower.includes('tornado') || lower.includes('deposit') || lower.includes('withdraw') || lower.includes('relayer')) {
    return { category: 'services', name: `tornado_${id}` };
  }

  return { category: 'modules', name: `module_${id}` };
}

console.log('Splitting webpack bundle into modules...\n');

const modules = splitWebpackModules(appJs);

// Save modules by category
const stats = { crypto: 0, services: 0, components: 0, store: 0, modules: 0, utils: 0 };

modules.forEach((content, id) => {
  // Only save substantial modules (> 500 chars)
  if (content.length > 500 && content.length < 500000) {
    const { category, name } = categorizeModule(content, id);
    const filePath = path.join(srcDir, category, `${name}.js`);

    // Add header comment
    const header = `/**
 * Module ID: ${id}
 * Category: ${category}
 * Size: ${content.length} bytes
 * Extracted from Tornado Cash UI bundle
 */

`;
    fs.writeFileSync(filePath, header + content);
    stats[category]++;
  }
});

console.log('Module extraction stats:');
Object.entries(stats).forEach(([cat, count]) => {
  console.log(`  ${cat}: ${count} modules`);
});

// Create an index file
const indexContent = `/**
 * Tornado Cash UI - Extracted Source Code
 *
 * This directory contains decompiled/beautified source code from the
 * Tornado Cash minified UI bundle.
 *
 * Directory Structure:
 * - app.js      : Main application bundle (beautified)
 * - vendor.js   : Third-party libraries (beautified)
 * - runtime.js  : Webpack runtime
 * - modules/    : Generic webpack modules
 * - components/ : Vue.js components
 * - store/      : Vuex store modules
 * - services/   : Web3/Ethers services
 * - crypto/     : Cryptographic functions (zkSNARK, Merkle trees)
 * - extracted/  : Specific code sections
 *
 * Configuration Files:
 * - analysis.json       : URL and contract analysis
 * - tornado-config.json : Network and Tornado configuration
 * - components.json     : List of Vue components
 *
 * Note: This is decompiled code - variable names are minified.
 */

module.exports = {
  // Re-export key modules if needed
};
`;

fs.writeFileSync(path.join(srcDir, 'index.js'), indexContent);

console.log('\nExtraction complete! Check src/ directory for organized modules.');
