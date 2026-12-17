![Manche Signal](assets/banner.svg)

# Manche Signal

Structural change detection for the proposed Manche Dependency Protocol (MDP), designed for interconnected smart contracts. Robinhood Chain integration is planned; the current implementation works with caller-supplied data.

## Implemented baseline

- `compareState`

## Quick start

Requires Node.js 22+. No external dependencies.

```sh
git clone https://github.com/manchesystems/signal.git
cd signal
npm test
node examples/basic.mjs
```

```js
import { compareState } from './src/index.mjs';
const base={chainId:1,address:'0x'+'a'.repeat(40),blockNumber:1,blockHash:'0x'+'1'.repeat(64),bytecode:'0x60',implementation:null};
console.log(compareState(base,{...base,blockNumber:2,blockHash:'0x'+'2'.repeat(64),bytecode:'0x61'}));
```

## Structure

- `src/index.mjs`: public functions
- `test/`: deterministic tests
- `examples/`: runnable local example

## Scope and limitations

Local, experimental baseline. Inputs are supplied by the caller and are not independently verified onchain. No live indexing, production service or audited security is claimed. Next: integrate versioned evidence schemas and validate against real provider capabilities.

[Architecture](https://github.com/manchesystems/docs) · [Ecosystem](https://github.com/manchesystems) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
