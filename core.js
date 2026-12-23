function splitFuel(totalNaira,flats){if(flats<=0)return 0;return Math.ceil(totalNaira/flats);}
function levyTotals(entries){let paid=0,owed=0;for(const e of entries){const ms=String(e).match(/\d[\d,]*/g);const n=ms?parseInt(ms[ms.length-1].replace(/,/g,'')):0;if(/owes|owe/i.test(e))owed+=n;else if(/paid/i.test(e))paid+=n;}return{paid,owed};}
function statement(month,entries){const t=levyTotals(entries);return 'Compound Levy Statement — '+month+'\nPaid: NGN '+t.paid.toLocaleString()+'\nOwed: NGN '+t.owed.toLocaleString()+'\n'+entries.join('\n');}
if(typeof module!=='undefined')module.exports={levyTotals,splitFuel,statement};
