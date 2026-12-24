function splitFuel(totalNaira,flats){if(!(flats>0)||!(totalNaira>0))return 0;return Math.ceil(totalNaira/flats);}
function levyTotals(entries){let paid=0,owed=0;for(const e of entries){const m=String(e).match(/(paid|owes|owe)\D*(\d[\d,]*)/i);if(m){const n=parseInt(m[2].replace(/,/g,''));if(/^ow/i.test(m[1]))owed+=n;else paid+=n;}}return{paid,owed};}
function statement(month,entries){const t=levyTotals(entries);return 'Compound Levy Statement — '+month+'\nPaid: NGN '+t.paid.toLocaleString()+'\nOwed: NGN '+t.owed.toLocaleString()+'\n'+entries.join('\n');}
if(typeof module!=='undefined')module.exports={levyTotals,splitFuel,statement};
