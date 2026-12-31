"use strict";
(()=>{
const $=id=>document.getElementById(id);
const RULES=globalThis.KanoriaSpellDraft, ATLAS=globalThis.KANORIA_SPELL_ATLAS;
const ui={
 de:{
 skip:"Zum Inhalt",optional:"Optionale Magie",title:"Zauberwerkstatt",subtitle:"Entwirf eine Formel oder finde einen geprüften Atlas-Eintrag.",character:"Charaktergenerator",gear:"Ausrüstung",draft:"Eigener Entwurf",atlas:"Zauberatlas",
 warning:"Entwürfe sind keine offiziellen Formeln. Die Spielleitung prüft sie vor dem Einsatz. Ein Export lernt oder bereitet keinen Zauber vor.",
 presetAttack:"Vorlage: Glutfunke",presetWard:"Vorlage: Warnband",presetRitual:"Vorlage: Werkspur",name:"Name",tier:"Mindeststufe",timing:"Zeitbedarf",kind:"Wirkungstyp",action:"Aktion",reaction:"Reaktion",work:"Arbeitsphase (Ritual)",utility:"Alltag",ward:"Schutzzeichen",damage:"Schaden",heal:"Heilung",check:"Wurf",sense:"Gespür 13",automatic:"Automatisch",aim:"Angriff gegen Verteidigung",drive:"Tatkraft 13",voice:"Stimme 13",range:"Reichweite",sameZone:"Dieselbe Zone",oneLink:"Eine offene Verbindung",duration:"Dauer",instant:"Sofort",nextTurn:"Bis zum Beginn deines nächsten Zugs",clashEnd:"Bis zum Gefechtsende (außerhalb: zehn Minuten)",die:"Würfel",d4:"1W4",d6:"1W6",damageType:"Schadensart",fire:"Feuer",cold:"Kälte",lightning:"Blitz",sonic:"Schall",physical:"Körperlich",trigger:"Genauer Auslöser",effect:"Beschreibung und klare Grenze",effectHelp:"Eine Wirkung, ein sichtbares Ziel. Beschreib, was geschieht und was nicht. Kein zusätzlicher Zahlenbonus, kein zweiter Effekt.",
 preview:"Entwurf prüfen",export:"Entwurf als JSON",rules:"Regelgrenzen · Z1–Z3",atlasIntro:"400 Formeln. Die Originaldaten sind von Entwürfen getrennt; die Auswahl ändert keine Figur.",search:"Suchen",school:"Tradition",all:"Alle",more:"Mehr anzeigen",footer:"Läuft lokal ohne Anmeldung. Keine Eingaben werden übertragen. Regelgrundlage: Tides of Kanoria, Z1–Z3; Zauberatlas, 400 Formeln.",
 count:"{shown} von {total} Treffern",noMatches:"Keine Formeln gefunden.",draftOK:"Als Entwurf geprüft. Erst die Spielleitung entscheidet über den Einsatz.",stale:"Nach Änderungen erneut „Entwurf prüfen“ wählen.",save:"JSON-Entwurf heruntergeladen.",showInCharacter:"Als Auswahl im Charaktergenerator ansehen",levelGate:"Stufe {lv} · {mana} maximales Mana · {prepared} vorbereitete Familien · Lernen: {learn} KR + 1 Arbeitsphase.",limit:"Ein sichtbares Ziel. Keine Wirkung durch feste Hindernisse; willige Ziele dürfen ablehnen.",damageLine:"Bei Treffer: 1W{die} + Schadensbonus · {type}. Sonst kein Effekt.",healLine:"Entwurfsgrenze: 1 LP bei einer wachen, willigen Person. Nur einmal vor einer Rast-Arbeitsphase im sicheren Hafen; ändert keinen Wundgrad.",costScrap:"Schrott",costTag:"Kosten",
 messages:{type:"Ungültiger Entwurf.",schema:"Das Format entspricht nicht der Entwurfsversion.",text:"Name, Wirkung und Auslöser müssen innerhalb der angegebenen Länge liegen. Verwende normalen Text.",level:"Wähle Mindeststufe 1, 6, 11 oder 16.",selection:"Wähle erlaubte Einstellungen.",trigger:"Eine Reaktion braucht einen genauen Auslöser; andere Zeiten nicht.",ritual:"Ein Ritual bleibt in derselben Zone und ist kein Angriff.",attack:"Schaden erfordert Aktion, Angriff gegen Verteidigung, eine offene Verbindung und sofortige Wirkung.",nonattack:"Nur ein Schadenszauber verwendet Angriff oder Schadenswürfel.",heal:"Heilung ist sofort, in derselben Zone und keine Reaktion.",cost:"Die Kosten passen nicht zur Mindeststufe und Zauberzeit.",stack:"Der Entwurf enthält eine nicht erlaubte Zusatzwirkung oder Ressourcenänderung.",numbers:"Schaden oder Heilung stehen bereits auf der Karte. Füge im Freitext keine weiteren Zahlenwerte dafür hinzu."},
 bounds:["Nur bei aktivierter optionaler Magie. Vor der Probe bezahlen; auch bei einem Fehlschlag. Höchstens ein Zauber pro Kampfrunde einschließlich Reaktionen. Kein Pulse für Zauber.","Eine Formel muss gelernt und vorbereitet sein. Erst im sicheren Hafen umstellen, eine Familie nur einmal. Höhere Formen sind eigene gelernte Zauber, kein Aufladen mit zusätzlichem Mana. Eine erhaltene Formel kann die Lerngebühr ersetzen, aber nicht die Arbeitsphase.","Aktion oder Reaktion kostet den normalen Einsatz. Ritual: trockene Oberfläche, eine ununterbrochene Arbeitsphase und 1 Mana plus 1–4 Schrott je nach Mindeststufe. Bei einem misslungenen Ritual verfallen Zeit und Material, ohne Teileffekt, außer ausdrücklich anders angegeben.","Mana füllt sich nach einer Rast-Arbeitsphase im sicheren Hafen, höchstens einmal in 24 Stunden. Nicht durch Nahrung, Gefechte, Reiseabschnitte oder andere Zauber. Mana und Pulse bleiben getrennt.","Gleichartige Effekte stapeln sich nicht. Nur ein andauernder eigener Zauber: Ein neuer beendet den alten. Bewusstlosigkeit beendet aufrechterhaltene Zauber. Bei Ansätzen gilt S. 22. Ein Angriff ist Standard gegen Verteidigung; natürliche 1 verfehlt, natürliche 20 trifft und gibt bei Schaden +3."]
 },
 en:{
 skip:"Skip to content",optional:"Optional magic",title:"Spell workshop",subtitle:"Draft a formula or find a rulebook Atlas entry.",character:"Character builder",gear:"Equipment",draft:"Custom draft",atlas:"Spell Atlas",
 warning:"Drafts are not official spells. The Guide checks them before play. Exporting does not learn or prepare any spell.",
 presetAttack:"Preset: Ember spark",presetWard:"Preset: Warning ribbon",presetRitual:"Preset: Bench trace",name:"Name",tier:"Minimum level",timing:"Timing",kind:"Effect type",action:"Action",reaction:"Reaction",work:"Work period (ritual)",utility:"Utility",ward:"Ward",damage:"Damage",heal:"Healing",check:"Roll",sense:"Sense 13",automatic:"Automatic",aim:"Aim vs Guard",drive:"Drive 13",voice:"Voice 13",range:"Range",sameZone:"Same zone",oneLink:"One open link",duration:"Duration",instant:"Instantaneous",nextTurn:"Until the start of your next turn",clashEnd:"Until clash end (outside a clash: ten minutes)",die:"Die",d4:"1d4",d6:"1d6",damageType:"Damage type",fire:"Fire",cold:"Cold",lightning:"Lightning",sonic:"Sonic",physical:"Physical",trigger:"Exact trigger",effect:"Description and clear limit",effectHelp:"One effect, one visible target. Say what it does and what it cannot do. No extra numerical bonus or second effect.",
 preview:"Check draft",export:"Export draft JSON",rules:"Rules at a glance · Z1–Z3",atlasIntro:"400 formulas. Canonical spells are separate from drafts. Browsing does not change a character.",search:"Search",school:"Tradition",all:"All",more:"Show more",footer:"Works offline without an account. No inputs are sent anywhere. Rules: Tides of Kanoria, Z1–Z3; Spell Atlas, 400 formulas.",
 count:"{shown} of {total} results",noMatches:"No formulas found.",draftOK:"Checked as a draft. The Guide still decides whether it fits your table.",stale:"After editing, choose Check draft again.",save:"Draft JSON downloaded.",showInCharacter:"View as a choice in the character builder",levelGate:"Level {lv} · {mana} maximum Mana · {prepared} prepared families · Learn: {learn} KR + 1 work period.",limit:"One visible target. Cannot cross solid barriers; willing targets may refuse.",damageLine:"On a hit: 1d{die} + Impact bonus · {type}. No other effect.",healLine:"Draft limit: restore 1 HP to a conscious, willing target. Once before a rest work period at safe port; does not change a wound grade.",costScrap:"scrap",costTag:"Cost",
 messages:{type:"Invalid draft.",schema:"This does not match the draft format.",text:"Name, effect and trigger must fit the stated lengths. Use plain text.",level:"Use minimum level 1, 6, 11 or 16.",selection:"Select an allowed option.",trigger:"A reaction needs a specific trigger; other timings do not.",ritual:"A ritual stays in your zone and is not an attack.",attack:"Damage requires an action, Aim vs Guard, one open link and an instantaneous effect.",nonattack:"Only damage spells use an Aim attack or damage dice.",heal:"Healing is instantaneous, in the same zone and not a reaction.",cost:"Costs do not match the minimum level and timing.",stack:"The text includes an unsupported extra effect or resource change.",numbers:"Damage or healing is already specified on the card. Do not add more numbers for them in free text."},
 bounds:["Use only when optional magic is enabled. Pay before rolling, even on a miss. Cast at most once per combat round including reactions. Pulse cannot boost spells.","Learn and prepare each formula. Change preparation at safe port; each family can be prepared only once. Higher forms are separately learned, not bought with extra Mana. A formula received as a reward waives the fee, not the work period.","An action or reaction spends its normal use. Rituals need a dry surface, one uninterrupted work period and 1 Mana plus 1–4 scrap by band. A missed ritual spends time and materials and has no partial effect unless printed.","Mana refills after a rest work period at safe port, at most once per 24 hours. Not from meals, fights, voyage legs or another spell. Mana and Pulse are separate.","Repeated effects do not stack. Maintain one ongoing spell; the new one ends the old. Losing consciousness ends sustained spells. Approach checks follow p. 22. Aim attacks work as Standard vs Guard: natural 1 misses, natural 20 hits and adds 3 impact if damaging."]
 }
};
let lang=new URLSearchParams(location.search).get("lang")==="en"?"en":"de", draft=null, limit=24;
const t=(k)=>ui[lang][k], form=$("builder-form");
function node(tag,text){const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;}
function interpolate(text,values){return text.replace(/\{(\w+)\}/g,(_,k)=>String(values[k]??""));}
function option(v,label){const o=node("option",label);o.value=v;return o;}
function drawLanguage(){
 document.documentElement.lang=lang;
 document.title=t("title")+" · Tides of Kanoria";
 for(const n of document.querySelectorAll("[data-t]"))n.textContent=t(n.dataset.t);
 $("lang").lang=lang==="de"?"en":"de";$("lang").textContent=lang==="de"?"English":"Deutsch";
 $("rules-list").replaceChildren(...t("bounds").map(s=>node("li",s)));
 const prior=$("school").value, bySchool=new Map();
 for(let i=0;i<ATLAS.en.length;i++)bySchool.set(ATLAS.en[i].tradition,ATLAS[lang][i].tradition);
 $("school").replaceChildren(option("",t("all")),...[...bySchool].sort((a,b)=>a[1].localeCompare(b[1],lang)).map(v=>option(...v)));
 $("school").value=prior;
 refreshBuilder(false); paintAtlas();
}
function readDraft(){
 const get=k=>form.elements.namedItem(k).value.trim(), lv=Number(get("minimumLevel")), timing=get("timing"), kind=get("kind");
 return {schema:"kanoria.spell-draft",version:1,ruleset:"kanoria-z1-z3",status:"draft",language:lang,name:get("name"),minimumLevel:lv,timing,check:get("check"),range:get("range"),kind,trigger:timing==="reaction"?get("trigger"):"",effect:get("effect"),damageDie:kind==="damage"?Number(get("damageDie")):null,damageType:kind==="damage"?get("damageType"):null,renewal:get("renewal"),cost:RULES.canonicalCost(lv,timing)};
}
function refreshBuilder(invalidate=true){
 const f=form.elements, d=readDraft(), reaction=d.timing==="reaction", damage=d.kind==="damage";
 for(const [id,on] of [["trigger-field",reaction],["die-field",damage],["type-field",damage]])$(id).hidden=!on;
 f.trigger.required=reaction;f.trigger.disabled=!reaction;
 if(invalidate||draft){const existed=!!draft;draft=null;$("export").disabled=true;$("draft-card").hidden=true;if(existed)$("draft-status").textContent=t("stale");}
}
function describe(d){
 const b=RULES.bands[d.minimumLevel], a=$("draft-card");
 const timings={action:"action",reaction:"reaction",work:"work"}, ranges={"same-zone":"sameZone","one-open-link":"oneLink"}, durations={instant:"instant","next-turn":"nextTurn","clash-end":"clashEnd"};
 const entry=[node("h3",d.name),node("p",t("draft")+" · "+t(timings[d.timing])+" · "+t(d.check)+" · "+t(ranges[d.range])),
   node("p",t("costTag")+": "+d.cost.mana+" Mana"+(d.cost.scrap?" + "+d.cost.scrap+" "+t("costScrap"):"")),node("p",interpolate(t("levelGate"),{lv:d.minimumLevel,...b})),
   node("p",t("duration")+": "+t(durations[d.renewal])),node("p",d.effect),node("p",t("limit"))];
 if(d.trigger)entry.push(node("p",t("trigger")+": "+d.trigger));
 if(d.kind==="damage")entry.push(node("p",interpolate(t("damageLine"),{die:d.damageDie,type:t(d.damageType)})));
 if(d.kind==="heal")entry.push(node("p",t("healLine")));
 a.replaceChildren(...entry);a.hidden=false;
}
const presets={
 attack:{timing:"action",kind:"damage",check:"aim",range:"one-open-link",renewal:"instant",level:1,damageDie:"4",damageType:"fire",de:["Glutfunke","Ein sichtbarer Funke trifft ein Ziel. Er setzt weder Kleidung noch Ausrüstung in Brand."],en:["Ember spark","A visible spark strikes one target. It does not set clothing or gear alight."]},
 ward:{timing:"reaction",kind:"ward",check:"automatic",range:"same-zone",renewal:"next-turn",level:1,de:["Warnband","Das Band wird sichtbar steif. Niemand wird aufgehalten.","Ein gewöhnliches Band in deiner Hand wird berührt."],en:["Warning ribbon","The ribbon visibly stiffens. It does not stop anyone.","An ordinary ribbon in your hand is touched."]},
 ritual:{timing:"work",kind:"utility",check:"sense",range:"same-zone",renewal:"instant",level:6,de:["Werkspur","Zeigt an einem zugänglichen Werkstück die älteste sichtbare Reparaturstelle. Repariert nichts."],en:["Bench trace","Points out the oldest visible repair on an accessible workpiece. It does not repair it."]}
};
for(const button of document.querySelectorAll("[data-preset]"))button.addEventListener("click",()=>{
 const p=presets[button.dataset.preset], f=form.elements;
 for(const k of ["timing","kind","check","range","renewal","damageDie","damageType"])if(p[k])f[k].value=p[k];
 f.minimumLevel.value=p.level;f.namedItem("name").value=p[lang][0];f.effect.value=p[lang][1];f.trigger.value=p[lang][2]??"";
 refreshBuilder();$("draft-status").textContent="";f.namedItem("name").focus();
});
form.addEventListener("input",refreshBuilder);
form.addEventListener("submit",e=>{
 e.preventDefault();const result=RULES.validateDraft(readDraft());
 draft=result.data;$("export").disabled=!draft;
 $("draft-status").textContent=draft?t("draftOK"):result.errors.map(k=>t("messages")[k]).join(" ");
 if(draft)describe(draft);else $("draft-card").hidden=true;
});
$("export").addEventListener("click",()=>{
 if(!draft)return;const safe=RULES.validateDraft(draft);if(!safe.ok)return;
 const blob=new Blob([JSON.stringify(safe.data,null,2)+"\n"],{type:"application/json"});
 const url=URL.createObjectURL(blob), a=node("a");a.href=url;a.download="kanoria-spell-draft.json";
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 $("draft-status").textContent=t("save");
});
function norm(s){return String(s??"").normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();}
function paintAtlas(){
 const query=norm($("search").value).trim().split(/\s+/).filter(Boolean),school=$("school").value, level=$("level").value, timing=$("timing-filter").value;
 const matches=ATLAS[lang].map((r,i)=>[r,ATLAS.en[i],ATLAS.de[i]]).filter(([r,e,d])=>
 (!school||e.tradition===school)&&(!level||String(r.minimum_level)===level)&&(!timing||e.timing===timing)
 &&query.every(q=>norm([r.id,e.name,d.name,e.tradition,d.tradition,r.effect].join(" ")).includes(q)));
 const cards=matches.slice(0,limit).map(([row])=>{
  const card=node("li");card.className="spell-entry";
  const title=node("h3",row.name), labels=node("p",row.id+" · "+row.tradition+" · "+t("tier")+" "+row.minimum_level);
  labels.className="meta";card.append(title,labels,node("p",[row.timing,row.roll,row.cost,row.default_range].join(" · ")),node("p",row.effect));
  if(row.minimum_level===1){
   const l=node("a",t("showInCharacter"));l.href="index.html?atlas="+encodeURIComponent(row.id);card.append(l);
  }
  return card;
 });
 $("results").replaceChildren(...cards);$("more").hidden=matches.length<=limit;
 $("atlas-count").textContent=matches.length?interpolate(t("count"),{shown:Math.min(limit,matches.length),total:matches.length}):t("noMatches");
}
for(const id of ["search","school","level","timing-filter"])$(id).addEventListener("input",()=>{limit=24;paintAtlas();});
$("more").addEventListener("click",()=>{const before=$("results").children.length;limit+=24;paintAtlas();const links=$("results").children[before];if(links){links.tabIndex=-1;links.focus();}});
$("lang").addEventListener("click",()=>{lang=lang==="de"?"en":"de";drawLanguage();});
drawLanguage();
})();
