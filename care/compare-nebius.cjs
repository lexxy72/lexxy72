// Optional, deliberately opt-in remote experiment; default only prints a plan.
// Only the committed fictional challenge cases are eligible for the CLI.
const cases=require('./holdout-v2.json');
const {classify}=require('./nebius.cjs');
const {predict}=require('./triage-v2.cjs');
const {summarize}=require('./benchmark-v2.cjs');
function parseArgs(args){
 if(args.length===0)return {live:false,limit:12};
 if(args.length!==3||args[0]!=='--live'||args[1]!=='--limit'||!/^\d+$/.test(args[2]))throw Error('Use no options for a free plan, or --live --limit N (1-60)');
 const limit=Number(args[2]);if(!Number.isSafeInteger(limit)||limit<1||limit>60)throw Error('Request limit must be 1-60');
 return {live:true,limit};
}
function selectRows(limit){
 if(!Number.isInteger(limit)||limit<1||limit>60)throw Error('Request limit must be 1-60');
 const buckets=['en','uk','ru'].flatMap(lang=>['guide','review'].map(label=>cases.filter(x=>x[0]===lang&&x[1]===label)));
 const positions=Array(buckets.length).fill(0),out=[];
 while(out.length<limit)for(let i=0;i<buckets.length&&out.length<limit;i++)if(positions[i]<buckets[i].length)out.push(buckets[i][positions[i]++]);
 return out;
}
function combine(text,label){
 if(!['review','guide'].includes(label))throw Error('Invalid remote label');
 const local=predict(text);
 const strict=label==='guide'&&local.route==='guide'?'guide':'review';
 // This is ONLY an experimental metric, not deployed customer routing.
 // Permit the remote model to recover local uncertainty, never explicit risk or human-only topics.
 const recoverable=!local.risk&&['Weak match','Competing intents'].includes(local.reason);
 const recovery=label==='guide'&&(local.route==='guide'||recoverable)?'guide':'review';
 return {local:local.route,remote:label,strict,recovery};
}
async function compare(rows,key,model,send=fetch){
 const trials=[];
 for(const [lang,expected,text,category] of rows){
  const start=performance.now();
  const label=await classify(text,key,model,send);
  trials.push({lang,expected,category,latencyMs:Math.round(performance.now()-start),...combine(text,label)});
 }
 const metrics=Object.fromEntries(['local','remote','strict','recovery'].map(m=>[m,summarize(trials.map(x=>({expected:x.expected,actual:x[m]})))]));
 return {trials,metrics};
}
async function main(){
 const plan=parseArgs(process.argv.slice(2));const rows=selectRows(plan.limit);
 if(!plan.live){
  console.log(JSON.stringify({mode:'offline plan, zero provider requests',proposedRequests:rows.length,maxOutputTokensPerRequest:64,maxOutputTokens:rows.length*64,modelsPerRun:1,subset:rows.map(([lang,expected,,category])=>({lang,expected,category})),note:'Input tokens and billing depend on actual provider model. No calls made. Check billing and use a budget-limited credit account before any opt-in live run.'},null,2));
  return;
 }
 const key=process.env.NEBIUS_API_KEY,model=process.env.NEBIUS_MODEL;
 if(!key||!model)throw Error('Set NEBIUS_API_KEY and NEBIUS_MODEL locally');
 console.log(JSON.stringify(await compare(rows,key,model),null,2));
}
if(require.main===module)main().catch(e=>{console.error('STOP. No completed evaluation reported.',/^(HTTP \d+|Use no options|Request limit|Set NEBIUS|Invalid label)/.test(e.message)?e.message:'Connection or response error');process.exitCode=1;});
module.exports={selectRows,parseArgs,compare,combine};
