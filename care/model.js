// A tiny supervised nearest-neighbor model. Training examples are fictional.
const Care = (() => {
  const training = {
    tracking: [
      'Where is my order?', 'Track my parcel', 'How do I track delivery?',
      'Show my tracking number', 'Has my package shipped?', 'Order delivery status',
      'Где моя посылка?', 'Как отследить заказ?', 'Когда доставят посылку?',
      'Какой статус доставки?', 'Где мой заказ?', 'Покажите трек номер',
      'Де моя посилка?', 'Як відстежити замовлення?', 'Коли доставлять посилку?',
      'Який статус доставки?', 'Де моє замовлення?', 'Покажіть трек номер'
    ],
    refund: [
      'Refund my order', 'I want my money back', 'Return this item',
      'Верните деньги', 'Возврат оплаты', 'Хочу вернуть товар',
      'Поверніть гроші', 'Повернення коштів', 'Хочу повернути товар'
    ],
    person: [
      'Can I speak to a person?', 'Connect me to support', 'I need a human agent',
      'Позовите оператора', 'Хочу поговорить с человеком', 'Соедините с менеджером',
      'Покличте оператора', 'Хочу поговорити з людиною', 'З’єднайте з менеджером'
    ]
  };
  function normalize(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  function features(text) {
    const s = ' '+normalize(text)+' ';
    const set = new Set();
    for (let i=0;i+2<s.length;i++) set.add(s.slice(i,i+3));
    return set;
  }
  function similarity(a,b) {
    let same=0;
    for(const x of a) if(b.has(x)) same++;
    return same/(Math.sqrt(a.size*b.size)||1);
  }
  const samples=Object.entries(training).flatMap(([label,lines])=>
    lines.map(line=>({label,line,vec:features(line)})));
  const threshold=.46;
  const sensitive=/paid|twice|сплат|двічі|заплат|дважды|refund|return|money|cancel|charg|payment|human|person|agent|support|manager|broken|lost|stolen|damag|missing|возврат|верн|деньг|оплат|отмен|повер|грош|кошт|скасу|оператор|человек|людин|менеджер|підтрим|поддерж|потер|загуб|пошкод|повреж/;
  function predict(text) {
    const vec=features(text);
    const matches=samples.map(({label,line,vec:v})=>({label,line,score:similarity(vec,v)}))
      .sort((a,b)=>b.score-a.score);
    const first=matches[0];
    const margin=first.score-matches.find(m=>m.label!==first.label).score;
    let reason='Tracking guidance';
    if(sensitive.test(normalize(text))) reason='Sensitive topic or human request';
    else if(first.score<threshold) reason='Weak match';
    else if(margin<.12) reason='Competing intents';
    else if(first.label!=='tracking') reason='Human-only topic';
    return {...first,reason,margin,route:reason==='Tracking guidance'?'guide':'review'};
  }
  return {predict,training,threshold};
})();
if(typeof module!=='undefined') module.exports=Care;
