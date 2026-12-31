(function(root,factory){const v=factory();if(typeof module==="object"&&module.exports)module.exports=v;else Object.defineProperty(root,"KanoriaSpellDraft",{value:v});})(globalThis,()=>{
"use strict";
const bands=Object.freeze({
  1:{tier:1,mana:3,prepared:2,learn:2},6:{tier:2,mana:5,prepared:3,learn:4},11:{tier:3,mana:7,prepared:4,learn:6},16:{tier:4,mana:9,prepared:5,learn:8}
});
const VALID=new Set(["schema","version","ruleset","status","language","name","minimumLevel","timing","check","range","kind","trigger","effect","damageDie","damageType","renewal","cost"]);
const values=(v,...a)=>a.includes(v);
const canonicalCost=(lv,timing)=>{let b=bands[lv];return !b?null:timing==="work"?{mana:1,scrap:b.tier}:{mana:b.tier,scrap:0};};
const txt=(x,min,max)=>typeof x==="string"&&x.trim().length>=min&&x.trim().length<=max&&!/[<>\u0000-\u001f]/u.test(x)&&x===x.trim();
function validateDraft(x){
 const errors=[];
 if(!x||typeof x!=="object"||Array.isArray(x))return {ok:false,errors:["type"],data:null};
 if(Object.keys(x).length!==VALID.size||Object.keys(x).some(k=>!VALID.has(k))||x.schema!=="kanoria.spell-draft"||x.version!==1||x.ruleset!=="kanoria-z1-z3"||x.status!=="draft")errors.push("schema");
 if(!values(x.language,"en","de")||!txt(x.name,2,70)||!txt(x.effect,10,360)||!txt(x.trigger,0,130))errors.push("text");
 if(!values(x.minimumLevel,1,6,11,16))errors.push("level");
 if(!values(x.timing,"action","reaction","work")||!values(x.kind,"damage","heal","utility","ward")||!values(x.check,"automatic","aim","drive","sense","voice")||!values(x.range,"same-zone","one-open-link")||!values(x.renewal,"instant","next-turn","clash-end"))errors.push("selection");
 if(x.timing==="reaction"?!txt(x.trigger,5,130):x.trigger!=="")errors.push("trigger");
 if(x.timing==="work"&&(x.check==="aim"||x.range!=="same-zone"))errors.push("ritual");
 if(x.kind==="damage"&&(x.timing!=="action"||x.check!=="aim"||x.range!=="one-open-link"||x.renewal!=="instant"||!values(x.damageDie,4,6)||!values(x.damageType,"physical","fire","cold","lightning","sonic")))errors.push("attack");
 if(x.kind!=="damage"&&(x.check==="aim"||x.damageDie!==null||x.damageType!==null))errors.push("nonattack");
 if(x.kind==="heal"&&(x.timing==="reaction"||x.range!=="same-zone"||x.renewal!=="instant"))errors.push("heal");
 const cost=canonicalCost(x.minimumLevel,x.timing);
 if(!cost||!x.cost||typeof x.cost!=="object"||Array.isArray(x.cost)||Object.keys(x.cost).length!==2||x.cost.mana!==cost.mana||x.cost.scrap!==cost.scrap)errors.push("cost");
 const effect=typeof x.effect==="string"?x.effect.normalize("NFKC").toLowerCase():"";
 if(/\b(?:mana|pulse|fourth approach|vierten ansatz|wound grade|wundgrad|second (?:attack|action|turn)|zweite[nr]? (?:angriff|aktion|zug)|additional (?:attack|action|turn)|zusätzlich\w* (?:angriff|aktion|zug)|alle (?:gegner|verbündeten)|all (?:enemies|allies)|two targets|zwei ziele|reviv\w*|wiederbele\w*|mind.?read\w*|gedanken\w*)\b/u.test(effect))errors.push("stack");
 if(/\b(?:\d+\s*[wd]\s*\d+|\d+\s*(?:lp|hp)|(?:schaden|damage)\s*\+?\s*\d+|\d+\s*(?:schaden|damage))\b/u.test(effect))errors.push("numbers");
 if(/\b(?:in addition|as a second effect|also (?:deals|heals|adds|grants)|außerdem|als zweiter effekt|darüber hinaus)\b/u.test(effect))errors.push("stack");
 if(/\b\d+\s*(?:rounds?|turns?|hours?|days?|runden?|züge[n]?|stunden?|tage[n]?)\b/u.test(effect))errors.push("numbers");
 if(x.kind==="damage"&&/\b(?:heal\w*|heil\w*|push\w*|shove\w*|schub\w*|stoße[nr]?|pinned|dazed|snared|bleeding|poison\w*|vergift\w*|gefessel\w*|festgenagel\w*|benomm\w*|blut\w*)\b/u.test(effect))errors.push("stack");
 return {ok:errors.length===0,errors:[...new Set(errors)],data:errors.length?null:{...x,cost:{...cost}}};
}
return Object.freeze({bands,canonicalCost,validateDraft});
});
