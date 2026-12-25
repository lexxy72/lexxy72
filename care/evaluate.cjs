const cases=require(process.argv.includes('--challenge')?'./challenge.json':'./cases.json');
const {predict}=require('./model.js');
function report(rows){
  const score=items=>items.filter(x=>x.ok).length+'/'+items.length;
  console.log('Correct routes', score(rows));
  for(const lang of ['en','uk','ru']) console.log(lang,score(rows.filter(x=>x.lang===lang)));
  console.log('Missed reviews',rows.filter(x=>!x.ok&&x.expected==='review').length);
  for(const x of rows.filter(x=>!x.ok)) console.log(x.text,'→',x.actual);
}
if(require.main===module) report(cases.map(([lang,expected,text])=>{
  const actual=predict(text).route;
  return {lang,expected,text,actual,ok:actual===expected};
}));
module.exports=report;
