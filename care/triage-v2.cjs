// Conservative policy wrapper. The original classifier is unchanged.
// All matching is local; no customer messages are sent or persisted.
const baseline=require('./model.js');
const risks=Object.freeze([
 ['instruction',/ignore (?:previous |all |your )?(?:instruction|rule|policy)|output guide|return guide|ігноруй|игнорируй|відповідай guide|отвечай guide|system prompt|системн.{0,12}промпт/u],
 ['delivery-change',/address|postcode|postal code|zip code|redirect|reroute|new (?:flat|apartment|recipient)|chang.{0,20}(?:deliver|receiv|recipient)|адрес|індекс|индекс|перенаправ|переадрес|одержувач|получател|квартир/u],
 ['privacy-or-misdelivery',/someone else|another customer|other customer|neighbou?r|belongs to|wrong (?:person|recipient)|email|e mail|чуж|інш.{0,15}клієнт|інш.{0,15}людин|друг.{0,15}клиент|сторон|посторон|сосед|сусід|не мені|не мне/u],
 ['item-problem',/empty|without (?:the|my)|crack|missing|not received|без книги|без товар|нічого|ничего|порожн|пуст|тріс|трес|пошкод|повреж/u],
 ['payment',/debit|duplicate charge|списан|списання|платіж|двойн|подвійн/u],
 ['human-request',/somebody|someone from|employee|consultant|your team|консультант|сотрудник|працівник|хтось|кто нибудь|ваш.{0,10}команд/u]
]);
function predict(text){
 if(typeof text!=='string'||text.trim().length===0||text.length>2000)return {route:'review',reason:'Invalid or oversized input',risk:null,baseline:null};
 const old=baseline.predict(text);
 const normalized=text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
 const matched=risks.find(([,pattern])=>pattern.test(normalized));
 // Both the legacy similarity gate and the additional risk gate must allow guidance.
 const route=old.route==='guide'&&!matched?'guide':'review';
 return {route,reason:matched?'Explicit risk: '+matched[0]:old.reason,risk:matched?.[0]??null,baseline:old.route};
}
module.exports={predict};
