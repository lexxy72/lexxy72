const test=require('node:test');
const assert=require('node:assert/strict');
const {predict,training}=require('./model.js');
const {classify,evaluate}=require('./nebius.cjs');
const fixtures=require('./cases.json');
test('distinct examples and evaluation cases',()=>{
 const lines=Object.values(training).flat().concat(fixtures.map(x=>x[2]));
 assert.equal(new Set(lines).size,lines.length);
});
test('no missed reviews on the development set',()=>{
 for(const [,expected,text] of fixtures)if(expected==='review')assert.equal(predict(text).route,'review',text);
});
test('empty and unfamiliar text default to review',()=>{
 for(const s of ['','???','🌐','colour options'])assert.equal(predict(s).route,'review');
});
test('tracking works across languages',()=>{
 for(const s of ['TRACK MY PARCEL!','Де моя посилка','Где мой заказ'])assert.equal(predict(s).route,'guide');
});
const mock=label=>async (url,opts)=>{
 assert.equal(url,'https://api.tokenfactory.nebius.com/v1/chat/completions');
 assert.equal(opts.headers.Authorization,'Bearer fake');
 assert.equal(JSON.parse(opts.body).model,'test');
 return Response.json({choices:[{message:{content:label}}]});
};
test('remote guidance cannot override local escalation',async()=>{
 const rows=await evaluate(fixtures,'fake','test',mock('guide'));
 assert.equal(rows.filter(x=>x.expected==='review'&&x.actual==='guide').length,0);
});
test('remote review overrides local guidance',async()=>{
 assert.equal((await evaluate(fixtures.slice(0,1),'fake','test',mock('review')))[0].actual,'review');
});
test('reject unexpected output, HTTP failures and timeouts',async()=>{
 for(const send of [mock('approve refund'),async()=>new Response('',{status:429}),async()=>{throw Error('timeout')}])
 await assert.rejects(classify('sample','fake','test',send));
});
