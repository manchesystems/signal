import test from 'node:test';
import assert from 'node:assert/strict';
import { compareState } from '../src/index.mjs';
const b={chainId:1,address:'0x'+'a'.repeat(40),blockNumber:1,blockHash:'0x'+'1'.repeat(64),bytecode:'0x60',implementation:null};
test('identifies bytecode and implementation changes',()=>assert.equal(compareState(b,{...b,blockNumber:2,blockHash:'0x'+'2'.repeat(64),bytecode:'0x61',implementation:'0x'+'b'.repeat(40)}).changes.length,2));
test('rejects wrong chain',()=>assert.throws(()=>compareState(b,{...b,chainId:2})));
