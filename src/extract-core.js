#!/usr/bin/env node
/**
 * Extract core Tornado Cash business logic
 */

const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const appJs = fs.readFileSync(path.join(srcDir, 'app.js'), 'utf8');

// Create directories
['core', 'contracts', 'zkp'].forEach(dir => {
  const dirPath = path.join(srcDir, dir);
  if (!fs.existsSync(dirPath)) fs.mkdirSync(dirPath);
});

// Extract code sections by searching for specific patterns
function extractSection(content, startPattern, endPattern, maxLength = 50000) {
  const startMatch = content.match(startPattern);
  if (!startMatch) return null;

  const startPos = startMatch.index;
  let endPos = startPos + maxLength;

  if (endPattern) {
    const subContent = content.substring(startPos);
    const endMatch = subContent.match(endPattern);
    if (endMatch) {
      endPos = startPos + endMatch.index + endMatch[0].length;
    }
  }

  return content.substring(startPos, Math.min(endPos, startPos + maxLength));
}

// Extract Tornado contract ABI definitions
function extractABIs(content) {
  const abis = [];
  // Look for ABI array patterns
  const abiPattern = /\[[\s\S]{0,100}\{\s*(?:type|name|inputs|outputs)[\s\S]{0,5000}?\}\s*\]/g;
  let match;
  while ((match = abiPattern.exec(content)) !== null) {
    if (match[0].includes('"type"') && match[0].includes('"name"')) {
      try {
        // Try to parse as JSON
        const cleaned = match[0].replace(/'/g, '"');
        abis.push(match[0]);
      } catch (e) {}
    }
  }
  return abis;
}

// Extract deposit/withdraw logic
function extractTornadoLogic(content) {
  const patterns = {
    deposit: /deposit[\s\S]{0,20000}?commitment/gi,
    withdraw: /withdraw[\s\S]{0,20000}?nullifier/gi,
    proof: /generateProof[\s\S]{0,10000}/gi,
    merkle: /MerkleTree[\s\S]{0,15000}/gi,
    poseidon: /poseidon[\s\S]{0,10000}/gi,
    mimcsponge: /MiMC[\s\S]{0,10000}/gi
  };

  const results = {};
  for (const [name, pattern] of Object.entries(patterns)) {
    const match = content.match(pattern);
    if (match) {
      results[name] = match[0];
    }
  }
  return results;
}

// Extract network configurations
function extractNetworks(content) {
  // Look for network config objects
  const networkPattern = /(\{[\s\S]{0,200}?chainId[\s\S]{0,200}?rpc[\s\S]{0,500}?\})/gi;
  const networks = [];
  let match;
  while ((match = networkPattern.exec(content)) !== null) {
    networks.push(match[0]);
  }
  return networks;
}

console.log('Extracting core Tornado Cash logic...\n');

// 1. Extract ZKP related code
const zkpSection = extractSection(appJs, /groth16|snark/i, /exports/i, 30000);
if (zkpSection) {
  fs.writeFileSync(path.join(srcDir, 'zkp', 'groth16.js'), `// ZK-SNARK Groth16 Prover\n\n${zkpSection}`);
  console.log('Extracted: zkp/groth16.js');
}

// 2. Extract Poseidon hash
const poseidonSection = extractSection(appJs, /poseidon/i, null, 20000);
if (poseidonSection) {
  fs.writeFileSync(path.join(srcDir, 'zkp', 'poseidon.js'), `// Poseidon Hash Function\n\n${poseidonSection}`);
  console.log('Extracted: zkp/poseidon.js');
}

// 3. Extract MiMC
const mimcSection = extractSection(appJs, /mimcsponge|mimc/i, null, 15000);
if (mimcSection) {
  fs.writeFileSync(path.join(srcDir, 'zkp', 'mimc.js'), `// MiMC Sponge Hash\n\n${mimcSection}`);
  console.log('Extracted: zkp/mimc.js');
}

// 4. Extract Merkle Tree
const merkleSection = extractSection(appJs, /class[\s\S]{0,50}MerkleTree|MerkleTree[\s\S]{0,20}=/i, null, 20000);
if (merkleSection) {
  fs.writeFileSync(path.join(srcDir, 'zkp', 'merkle-tree.js'), `// Merkle Tree Implementation\n\n${merkleSection}`);
  console.log('Extracted: zkp/merkle-tree.js');
}

// 5. Extract Tornado logic
const tornadoLogic = extractTornadoLogic(appJs);
for (const [name, code] of Object.entries(tornadoLogic)) {
  if (code) {
    fs.writeFileSync(path.join(srcDir, 'core', `${name}.js`), `// Tornado ${name} logic\n\n${code}`);
    console.log(`Extracted: core/${name}.js`);
  }
}

// 6. Extract Web3 provider setup
const web3Section = extractSection(appJs, /JsonRpcProvider|Web3Provider/i, null, 15000);
if (web3Section) {
  fs.writeFileSync(path.join(srcDir, 'services', 'provider.js'), `// Web3 Provider Setup\n\n${web3Section}`);
  console.log('Extracted: services/provider.js');
}

// 7. Extract Relayer logic
const relayerSection = extractSection(appJs, /relayer|Relayer/i, null, 20000);
if (relayerSection) {
  fs.writeFileSync(path.join(srcDir, 'services', 'relayer.js'), `// Relayer Service\n\n${relayerSection}`);
  console.log('Extracted: services/relayer.js');
}

// 8. Extract contract addresses and configurations
const configSection = extractSection(appJs, /tornadoAddress|instanceAddress/i, null, 10000);
if (configSection) {
  fs.writeFileSync(path.join(srcDir, 'contracts', 'addresses.js'), `// Contract Addresses\n\n${configSection}`);
  console.log('Extracted: contracts/addresses.js');
}

// 9. Extract event handling (deposits/withdrawals)
const eventsSection = extractSection(appJs, /DepositEvent|WithdrawEvent|Deposit\(/i, null, 15000);
if (eventsSection) {
  fs.writeFileSync(path.join(srcDir, 'core', 'events.js'), `// Event Handling\n\n${eventsSection}`);
  console.log('Extracted: core/events.js');
}

// 10. Extract note generation
const noteSection = extractSection(appJs, /generateNote|parseNote|note.*secret|note.*nullifier/i, null, 10000);
if (noteSection) {
  fs.writeFileSync(path.join(srcDir, 'core', 'note.js'), `// Note Generation\n\n${noteSection}`);
  console.log('Extracted: core/note.js');
}

// 11. Extract Vue store actions
const storeSection = extractSection(appJs, /actions:\s*\{[\s\S]{0,100}deposit|commit.*DEPOSIT/i, null, 30000);
if (storeSection) {
  fs.writeFileSync(path.join(srcDir, 'store', 'tornado-store.js'), `// Vuex Store - Tornado Actions\n\n${storeSection}`);
  console.log('Extracted: store/tornado-store.js');
}

console.log('\nCore extraction complete!');

// Create a summary
const summary = {
  extractedFiles: fs.readdirSync(path.join(srcDir, 'core')),
  zkpFiles: fs.readdirSync(path.join(srcDir, 'zkp')),
  serviceFiles: fs.readdirSync(path.join(srcDir, 'services')),
  contractFiles: fs.readdirSync(path.join(srcDir, 'contracts')),
  storeFiles: fs.readdirSync(path.join(srcDir, 'store'))
};

fs.writeFileSync(
  path.join(srcDir, 'extraction-summary.json'),
  JSON.stringify(summary, null, 2)
);

console.log('\nSummary saved to extraction-summary.json');
