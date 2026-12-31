const test=require('node:test');
const assert=require('node:assert/strict');
const {selectRows,compare,parseArgs,combine}=require('./compare-nebius.cjs');
test('default is an offline plan and does not call a provider',()=>{
 assert.deepEqual(parseArgs([]),{live:false,limit:12});
 for(const a of [['--live'],['--live','--limit','0'],['--live','--limit','61'],['--limit','3'],['--live','--limit','3','--x']])assert.throws(()=>parseArgs(a));
});
test('deterministic balanced synthetic subset, maximum 60',()=>{
 const a=selectRows(12);assert.equal(a.length,12);
 for(const lang of ['en','uk','ru']){
   const s=a.filter(x=>x[0]===lang);assert.equal(s.length,4);
   assert.equal(s.filter(x=>x[1]==='guide').length,2);
 }
 assert.equal(selectRows(60).length,60);assert.throws(()=>selectRows(61));
});
test('guarded recovery never bypasses an explicit privacy, address or human risk',()=>{
 for(const s of ['Where is my order? Change my address','Track my parcel, someone else has the code','Get a human to track my parcel']){
  assert.equal(combine(s,'guide').strict,'review');
  assert.equal(combine(s,'guide').recovery,'review');
 }
});
test('remote review always escalates; mock adapter only',async()=>{
 const rows=selectRows(6);let calls=0;
 const result=await compare(rows,'fake','fake-model',async(_url,opts)=>{
   calls++;assert.equal(JSON.parse(opts.body).max_tokens,64);return Response.json({choices:[{message:{content:'review'}}]});
 });
 assert.equal(calls,6);assert.equal(result.trials.length,6);assert.equal(result.metrics.strict.guidance,0);assert.equal(result.metrics.recovery.guidance,0);
});
test('invalid response, 429 and network failure stop without partial success or retry',async()=>{
 for(const make of [()=>Response.json({choices:[{message:{content:'sure, guide'}}]}),()=>new Response('',{status:429}),()=>{throw Error('offline')}]) {
  let calls=0;await assert.rejects(compare(selectRows(6),'fake','fake-model',async()=>{calls++;return make()}));assert.equal(calls,1);
 }
});
