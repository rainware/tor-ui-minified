#!/usr/bin/env node
/**
 * Webpack Bundle Module Extractor
 * Extracts individual modules from minified webpack bundles
 */

const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const modulesDir = path.join(srcDir, 'modules');

// Read the main app bundle
const appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');

// Extract webpack modules pattern: function(e,c,t) or (e,c,t)=>
const modulePattern = /\[function\s*\(([a-z,\s]*)\)\s*\{([\s\S]*?)\}\s*(?=,\s*function|\]\s*\))/g;

// Alternative: Match numbered modules in webpack push format
// (window.webpackJsonp=window.webpackJsonp||[]).push([[2],[...modules...]])
const webpackPushPattern = /\.push\(\[\[(\d+)\],\s*\[([\s\S]*?)\]\s*\)/;

// Find module boundaries by looking for function definitions
function extractModulesByIndex(content) {
  const modules = {};

  // Pattern for webpack module format: 123: function(e,c,t) {...}
  const indexedModulePattern = /(\d+):\s*function\s*\([^)]*\)\s*\{/g;

  let match;
  const positions = [];

  while ((match = indexedModulePattern.exec(content)) !== null) {
    positions.push({
      index: match[1],
      start: match.index,
      funcStart: match.index + match[0].length - 1
    });
  }

  // Extract content between modules
  for (let i = 0; i < positions.length; i++) {
    const current = positions[i];
    const next = positions[i + 1];

    let endPos;
    if (next) {
      // Find the closing brace before next module
      endPos = next.start - 1;
    } else {
      // Last module - find closing pattern
      endPos = content.length - 100;
    }

    const moduleContent = content.substring(current.start, endPos);

    // Only save if module is substantial
    if (moduleContent.length > 100) {
      modules[current.index] = moduleContent;
    }
  }

  return modules;
}

// Identify module type based on content
function identifyModuleType(content) {
  if (content.includes('Vue.component') || content.includes('render:') || content.includes('staticRenderFns')) {
    return 'components';
  }
  if (content.includes('Vuex') || content.includes('mapState') || content.includes('mutations')) {
    return 'store';
  }
  if (content.includes('ethers') || content.includes('Web3') || content.includes('Provider')) {
    return 'services';
  }
  if (content.includes('tornado') || content.includes('deposit') || content.includes('withdraw')) {
    return 'tornado';
  }
  return 'modules';
}

// Extract key code patterns
function extractKeyPatterns(content) {
  const patterns = {
    // RPC endpoints
    rpc: content.match(/https?:\/\/[^"'\s,}]+/g) || [],
    // Contract addresses (0x followed by 40 hex chars)
    contracts: content.match(/0x[a-fA-F0-9]{40}/g) || [],
    // Function names
    functions: content.match(/function\s+([a-zA-Z_$][a-zA-Z0-9_$]*)/g) || [],
    // Exports
    exports: content.match(/exports\.([a-zA-Z_$][a-zA-Z0-9_$]*)/g) || []
  };
  return patterns;
}

console.log('Analyzing webpack bundle...\n');

// Extract some key patterns from the whole bundle
const keyPatterns = extractKeyPatterns(appJs);

console.log('Found URLs:', [...new Set(keyPatterns.rpc)].slice(0, 20));
console.log('\nFound contract addresses:', [...new Set(keyPatterns.contracts)].slice(0, 10));

// Save analysis results
const analysisResult = {
  urls: [...new Set(keyPatterns.rpc)],
  contracts: [...new Set(keyPatterns.contracts)],
  totalSize: appJs.length,
  analyzedAt: new Date().toISOString()
};

fs.writeFileSync(
  path.join(srcDir, 'analysis.json'),
  JSON.stringify(analysisResult, null, 2)
);

console.log('\nAnalysis saved to src/analysis.json');

// Try to extract individual Vue components and modules
const vueComponentPattern = /name:\s*["']([A-Za-z]+)["']/g;
const components = [];
let compMatch;
while ((compMatch = vueComponentPattern.exec(appJs)) !== null) {
  components.push(compMatch[1]);
}

console.log('\nFound Vue components:', [...new Set(components)].slice(0, 30));

// Save component list
fs.writeFileSync(
  path.join(srcDir, 'components.json'),
  JSON.stringify([...new Set(components)], null, 2)
);

console.log('\nExtraction complete!');
