const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.splitFuel(45000,6),7500);assert.deepStrictEqual(C.levyTotals(['Flat 3 paid 15000','Flat 2 owes 5000']),{paid:15000,owed:5000});assert.ok(C.statement('Dec',['Flat 3 paid 15000']).includes('15,000'));
console.log('ALL TESTS PASS');
