// Offline reproducible comparison. No network, credentials, or generated metric labels.
const crypto=require('node:crypto');
const fs=require('node:fs');
const baseline=require('./model.js').predict;
const candidate=require('./triage-v2.cjs').predict;
const sets=[['development','cases.json'],['prior-challenge','challenge.json'],['new-synthetic-challenge','holdout-v2.json']];
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function summarize(rows){
 const shouldReview=rows.filter(r=>r.expected==='review').length;
 const shouldGuide=rows.length-shouldReview;
 const missed=rows.filter(r=>r.expected==='review'&&r.actual==='guide').length;
 const unnecessary=rows.filter(r=>r.expected==='guide'&&r.actual==='review').length;
 return {n:rows.length,correct:rows.length-missed-unnecessary,missedReviews:missed,reviewCases:shouldReview,unnecessaryReviews:unnecessary,guideCases:shouldGuide,guidance:rows.filter(r=>r.actual==='guide').length};
}
function compare(rows,predict){
 const actual=rows.map(([lang,expected,text,category])=>({lang,expected,text,category:category??'legacy',actual:predict(text).route}));
 return {overall:summarize(actual),byLanguage:Object.fromEntries(['en','uk','ru'].map(lang=>[lang,summarize(actual.filter(x=>x.lang===lang))])),errors:actual.filter(x=>x.expected!==x.actual)};
}
function run(){
 return {schema:'care-desk-benchmark-v2',mode:'offline, synthetic; not independent human evaluation',datasetNote:'New challenge frozen before running candidate; both prompt design and labels by same AI-assisted project author. Development and prior challenge not unseen.',sets:sets.map(([name,file])=>{
  const raw=fs.readFileSync(__dirname+'/'+file),rows=JSON.parse(raw);
  return {name,dataset:file,sha256:sha(raw),baseline:compare(rows,baseline),candidate:compare(rows,candidate)};
 })};
}
if(require.main===module) {
 const results=run();
 if(process.argv.includes('--json'))console.log(JSON.stringify(results,null,2));
 else for(const s of results.sets) {console.log(s.name);for(const model of ['baseline','candidate'])console.log(model,JSON.stringify(s[model].overall));}
}
module.exports={summarize,compare,run};
