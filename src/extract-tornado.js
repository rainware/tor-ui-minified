#!/usr/bin/env node
/**
 * Extract Tornado Cash specific code and configurations
 */

const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');

// Extract network configurations
function extractNetworkConfig(content) {
  const configs = {};

  // Find chain IDs
  const chainIdPattern = /chainId:\s*(\d+)/g;
  let match;
  const chainIds = new Set();
  while ((match = chainIdPattern.exec(content)) !== null) {
    chainIds.add(match[1]);
  }
  configs.chainIds = [...chainIds];

  // Find RPC URLs
  const rpcPattern = /(https?:\/\/[^"'\s,}]+(?:infura|alchemy|rpc|bsc|eth|mainnet|ankr)[^"'\s,}]*)/gi;
  const rpcs = new Set();
  while ((match = rpcPattern.exec(content)) !== null) {
    rpcs.add(match[1]);
  }
  configs.rpcUrls = [...rpcs];

  // Find contract addresses with context
  const contractPattern = /["']?(0x[a-fA-F0-9]{40})["']?\s*(?:,|\})/g;
  const contracts = new Set();
  while ((match = contractPattern.exec(content)) !== null) {
    if (match[1] !== '0x0000000000000000000000000000000000000000') {
      contracts.add(match[1].toLowerCase());
    }
  }
  configs.contracts = [...contracts];

  return configs;
}

// Extract Tornado-specific patterns
function extractTornadoConfig(content) {
  const tornado = {};

  // Find deposit amounts (0.1, 1, 10, 100)
  const amountPattern = /["']?(\d+(?:\.\d+)?)\s*(?:ETH|BNB|eth|bnb)["']?/gi;
  const amounts = new Set();
  let match;
  while ((match = amountPattern.exec(content)) !== null) {
    amounts.add(match[1]);
  }
  tornado.amounts = [...amounts];

  // Find merkle tree related code
  tornado.hasMerkleTree = content.includes('MerkleTree') || content.includes('merkle');
  tornado.hasZkSnark = content.includes('snark') || content.includes('groth16') || content.includes('proving');
  tornado.hasRelayer = content.includes('relayer') || content.includes('Relayer');

  // Extract currency symbols
  const currencyPattern = /currency:\s*["']([A-Za-z]+)["']/g;
  const currencies = new Set();
  while ((match = currencyPattern.exec(content)) !== null) {
    currencies.add(match[1]);
  }
  tornado.currencies = [...currencies];

  return tornado;
}

// Extract Vue store modules
function extractStoreModules(content) {
  const storePattern = /state:\s*\{([^}]+)\}/g;
  const stores = [];
  let match;
  while ((match = storePattern.exec(content)) !== null) {
    const stateContent = match[1];
    // Extract state properties
    const props = stateContent.match(/([a-zA-Z_$][a-zA-Z0-9_$]*):/g);
    if (props && props.length > 2) {
      stores.push(props.map(p => p.replace(':', '')));
    }
  }
  return stores;
}

// Extract API endpoints
function extractApiEndpoints(content) {
  const endpoints = new Set();

  // GraphQL endpoints
  const graphqlPattern = /["'](https?:\/\/[^"']+graphql[^"']*)["']/gi;
  let match;
  while ((match = graphqlPattern.exec(content)) !== null) {
    endpoints.add(match[1]);
  }

  // API endpoints
  const apiPattern = /["'](https?:\/\/[^"']+api[^"']*)["']/gi;
  while ((match = apiPattern.exec(content)) !== null) {
    endpoints.add(match[1]);
  }

  return [...endpoints];
}

console.log('Extracting Tornado Cash configuration...\n');

const networkConfig = extractNetworkConfig(appJs);
const tornadoConfig = extractTornadoConfig(appJs);
const storeModules = extractStoreModules(appJs);
const apiEndpoints = extractApiEndpoints(appJs);

const fullConfig = {
  network: networkConfig,
  tornado: tornadoConfig,
  storeModules: storeModules.slice(0, 10),
  apiEndpoints: apiEndpoints,
  extractedAt: new Date().toISOString()
};

console.log('=== Network Configuration ===');
console.log('Chain IDs:', networkConfig.chainIds);
console.log('RPC URLs:', networkConfig.rpcUrls);
console.log('Contracts (first 10):', networkConfig.contracts.slice(0, 10));

console.log('\n=== Tornado Configuration ===');
console.log('Has Merkle Tree:', tornadoConfig.hasMerkleTree);
console.log('Has ZK-SNARK:', tornadoConfig.hasZkSnark);
console.log('Has Relayer:', tornadoConfig.hasRelayer);
console.log('Currencies:', tornadoConfig.currencies);

console.log('\n=== API Endpoints ===');
apiEndpoints.forEach(e => console.log(' -', e));

// Save full config
fs.writeFileSync(
  path.join(srcDir, 'tornado-config.json'),
  JSON.stringify(fullConfig, null, 2)
);

console.log('\nConfiguration saved to src/tornado-config.json');

// Now extract specific code sections
const codeExtractDir = path.join(srcDir, 'extracted');
if (!fs.existsSync(codeExtractDir)) {
  fs.mkdirSync(codeExtractDir);
}

// Extract ethers.js related code section
const ethersSection = appJs.match(/ethers[\s\S]{0,5000}provider[\s\S]{0,2000}/i);
if (ethersSection) {
  fs.writeFileSync(path.join(codeExtractDir, 'ethers-section.js'), ethersSection[0]);
}

// Extract merkle tree section
const merkleSection = appJs.match(/merkle[\s\S]{0,10000}/i);
if (merkleSection) {
  fs.writeFileSync(path.join(codeExtractDir, 'merkle-section.js'), merkleSection[0]);
}

console.log('Code sections extracted to src/extracted/');
