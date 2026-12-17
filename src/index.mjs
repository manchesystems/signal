export function compareState(before,after){
 const valid=v=>v&&Number.isSafeInteger(v.chainId)&&v.chainId>0&&/^0x[0-9a-f]{40}$/i.test(v.address??'')&&Number.isSafeInteger(v.blockNumber)&&v.blockNumber>=0&&/^0x[0-9a-f]{64}$/i.test(v.blockHash??'')&&/^0x(?:[0-9a-f]{2})*$/i.test(v.bytecode??'')&&(v.implementation===null||/^0x[0-9a-f]{40}$/i.test(v.implementation??''));
 if(!valid(before)||!valid(after)||before.chainId!==after.chainId||before.address.toLowerCase()!==after.address.toLowerCase()||before.blockNumber>after.blockNumber||(before.blockNumber===after.blockNumber&&before.blockHash.toLowerCase()!==after.blockHash.toLowerCase()))throw new TypeError('Incompatible contract states');
 const changes=[];for(const field of ['bytecode','implementation']){const a=before[field]?.toLowerCase()??null,b=after[field]?.toLowerCase()??null;if(a!==b)changes.push({field,before:a,after:b})}
 return {chainId:after.chainId,address:after.address.toLowerCase(),fromBlock:before.blockNumber,toBlock:after.blockNumber,fromHash:before.blockHash.toLowerCase(),toHash:after.blockHash.toLowerCase(),changes};
}
