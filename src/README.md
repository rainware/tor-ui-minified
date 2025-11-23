# Tornado Cash UI - Decompiled Source

This directory contains decompiled/beautified source code extracted from the Tornado Cash minified UI bundle.

## Directory Structure

```
src/
├── app.js              # Main application bundle (beautified, 13.6MB)
├── vendor.js           # Third-party libraries (beautified, 2.1MB)
├── runtime.js          # Webpack runtime
├── core/               # Core Tornado business logic
│   ├── merkle.js       # Merkle tree operations
│   ├── poseidon.js     # Poseidon hash function
│   ├── mimcsponge.js   # MiMC sponge hash
│   └── note.js         # Note generation (BIP39)
├── zkp/                # Zero-Knowledge Proof components
│   ├── groth16.js      # Groth16 prover
│   ├── poseidon.js     # Poseidon for ZKP
│   ├── mimc.js         # MiMC hash
│   └── merkle-tree.js  # ZK Merkle tree
├── services/           # Web3 services
│   ├── provider.js     # Web3/Ethers provider
│   └── relayer.js      # Relayer service
├── modules/            # Generic webpack modules
├── components/         # Vue.js components
├── store/              # Vuex store modules
├── contracts/          # Contract addresses/ABIs
├── extracted/          # Raw code sections
└── *.json              # Configuration files
```

## Configuration Files

- `tornado-config.json` - Network config, RPC URLs, contract addresses
- `analysis.json` - Full URL and contract analysis
- `components.json` - List of Vue components found
- `extraction-summary.json` - Summary of extracted files

## Key RPC Endpoints Found

| Network | RPC URL |
|---------|---------|
| Ethereum Mainnet | `https://mainnet.infura.io/v3/9b8f0ddb3e684ece890f594bf1710c88` |
| Ethereum (Cloudflare) | `https://cloudflare-eth.com/` |
| BSC | `https://bsc-dataseed.binance.org` |
| Polygon | `https://rpc-mainnet.maticvigil.com` |
| Arbitrum | `https://arb1.arbitrum.io/rpc` |

## Supported Chain IDs

- `1` - Ethereum Mainnet
- `56` - BNB Smart Chain
- `137` - Polygon
- `42161` - Arbitrum One
- `100` - Gnosis Chain (xDai)

## Technologies Used

- **Frontend**: Vue.js 2, Nuxt.js, Vuex, Buefy
- **Web3**: ethers.js v5
- **Crypto**: snarkjs, circomlib (Poseidon, MiMC)
- **ZKP**: Groth16 proving system

## Note

This is decompiled code - variable and function names are minified/obfuscated.
The code structure has been inferred from patterns in the webpack bundle.
