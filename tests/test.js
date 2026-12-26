const assert=require('assert');const C=require('../core.js');
assert.strictEqual(C.splitFuel(45000,6),7500);assert.deepStrictEqual(C.levyTotals(['Flat 3 paid 15000','Flat 2 owes 5000']),{paid:15000,owed:5000});assert.ok(C.statement('Dec',['Flat 3 paid 15000']).includes('15,000'));
// Edge cases (24 Dec 2026): a flat number alone is not an amount; no negative splits.
assert.deepStrictEqual(C.levyTotals(['Flat 3 paid','Flat 2 owes']),{paid:0,owed:0});
assert.deepStrictEqual(C.levyTotals(['Flat 3 paid NGN 15,000','Flat 2 OWES 5,000','Flat 1 pending']),{paid:15000,owed:5000});
assert.deepStrictEqual(C.levyTotals([]),{paid:0,owed:0});
assert.strictEqual(C.splitFuel(10000,3),3334); // ceil: flats never underpay the fuel bill
assert.strictEqual(C.splitFuel(10000,0),0);
assert.strictEqual(C.splitFuel(-5000,5),0);
assert.strictEqual(C.splitFuel(0,5),0);
assert.ok(C.statement('Jan 2027',[]).includes('Paid: NGN 0'));
// Edge cases (25 Dec 2026): decimal amounts kept, fractional flats, null entries.
assert.deepStrictEqual(C.levyTotals(['Flat 3 paid 15,000.50','Flat 2 owes 5,000.25']),{paid:15000.5,owed:5000.25});
assert.strictEqual(C.splitFuel(10000,2.5),5000);
assert.strictEqual(C.splitFuel(Infinity,5),0);
assert.deepStrictEqual(C.levyTotals(null),{paid:0,owed:0});
assert.ok(C.statement('Jan 2027',null).includes('Paid: NGN 0'));
// Edge cases (26 Dec 2026): typed totals with commas/spaces must parse.
assert.strictEqual(C.splitFuel('45,000', 6), 7500);
assert.strictEqual(C.splitFuel(' 45,000 ', '6'), 7500);
assert.strictEqual(C.splitFuel('45,000.50', 2), 22501);
console.log('ALL TESTS PASS (19 assertions)');
