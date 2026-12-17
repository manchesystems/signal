import { compareState } from '../src/index.mjs';
const base={chainId:1,address:'0x'+'a'.repeat(40),blockNumber:1,blockHash:'0x'+'1'.repeat(64),bytecode:'0x60',implementation:null};
console.log(compareState(base,{...base,blockNumber:2,blockHash:'0x'+'2'.repeat(64),bytecode:'0x61'}));
