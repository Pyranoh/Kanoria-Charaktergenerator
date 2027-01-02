/* Four-page Aranami sheet. The original book art is left untouched; PDF form fields sit inside the printed boxes. */
((host)=>{
 "use strict";
 const name=x=>host.PDFLib.PDFName.of(x);
 const outputFiles={de:"character-print-DE.pdf?v=aranami2",en:"character-print-EN.pdf?v=aranami2"};
 const templateBase=new URL(".",document.currentScript.src);
 const readTemplate=async lang=>{
   const response=await fetch(new URL(outputFiles[lang],templateBase),{credentials:"same-origin",cache:"force-cache"});
   if(!response.ok)throw Error("Der neue Charakterbogen konnte nicht geladen werden.");
   const data=await response.arrayBuffer();
   if(data.byteLength>3*1024*1024)throw Error("Die Vorlagedatei ist größer als erwartet.");
   return data;
 };
 const shape=()=>host.KANORIA_UNDERWATER_FIELDS;
 const profileDe={Striker:"Brecher",Lookout:"Späher",Warden:"Wächter",Surgeon:"Feldarzt",Corsair:"Korsar",Pilot:"Lotse"};
 const profileEn={Striker:"Breaker",Lookout:"Scout",Warden:"Warden",Surgeon:"Field Medic",Corsair:"Corsair",Pilot:"Pilot"};
 const originsDe={Human:"Mensch",Giant:"Riese","Serpent Isles":"Schlangeninseln"};
 const de=(x,localized)=>localized??x;
 const timing=(x,lang)=>lang==="en"?(x.timing??""):({Action:"Aktion",Reaction:"Reaktion",Work:"Arbeitsphase"})[x.timing]??x.timing??"";
 const asMana=cost=>String(cost??"").match(/^\d+/)?.[0]??"";
 function defaults({vals,localized={},magic,lang}){
   const deDE=lang==="de";
   const labels=deDE?profileDe:profileEn;
   const val={
     ...vals,origin:deDE?originsDe[vals.origin]??vals.origin:vals.origin,
     role:labels[vals.role]??vals.role,
     trade:deDE?vals.trade:localized.tradeEn??vals.trade,
     roleEdge:deDE?localized.edgeDe??vals.roleEdge:vals.roleEdge,
     memory:deDE?localized.memoryDe??vals.memory:vals.memory,
     "weapon.name":deDE?localized.weaponDe??vals.weapon:vals.weapon,
     weaponReach:deDE?localized.weaponReachDe??vals.weaponReach:vals.weaponReach,
     weaponEffect:deDE?localized.weaponEffectDe??vals.weaponEffect:vals.weaponEffect,
     "gear.1.item":deDE?localized.weaponDe??vals["gear.1.item"]:vals["gear.1.item"],
     weaponTechnique:deDE?localized.weaponNoteDe??"":localized.weaponNoteEn??"",
     background:vals.background??"",pulseMax:2,
     "armor.name":deDE?(vals.armorWear?"Segeltuchjacke":"Alltagskleidung"):vals.armor,
     "armor.1.ar":vals.armorWear?1:0,"armor.1.dur":vals.armorWear?"6":"","armor.1.durMax":vals.armorWear?"6":"",
     "career.1.name":deDE?vals.careerTechnique:localized.careerTitleEn??vals.careerTechnique,
     "career.1.use":deDE?localized.careerUseDe??"":localized.careerUseEn??"",
     contacts:[vals.rival,vals.contact,vals.keepsake,deDE?localized.memoryDe:vals.memory].filter(Boolean).join(" · "),
     goals:vals.promise??"",
     talentGift:[vals.gift].filter(Boolean).join(" · "),
     condition:vals.log??"",
   };
   for(let i=1;i<=6;i++){
     const notes=String(vals["gear."+i+".notes"]??"");
     const supply=notes.match(/^(\d+) uses?$/)?.[1];
     if(supply){val["gear."+i+".supply"]=supply;val["gear."+i+".supplyMax"]=supply;val["gear."+i+".notes"]="";}
   }
   if(magic){
     val["magic.current"]=magic.mana??3;val["magic.max"]=magic.mana??3;
     val["magic.reserve"]=magic.reserve??"";val["magic.prepared"]=magic.spells.length+"/2";val["magic.limit"]=1;
     for(const [i,x] of (magic.basics??[]).entries()){
       const key="basic."+(i+1)+".", local=deDE?x.de:x.en;
       val[key+"name"]=local.name;val[key+"effect"]=local.effect;
     }
     for(const [i,x] of magic.spells.entries()){
       const key="spell."+(i+1)+".";
       Object.assign(val, {
        [key+"name"]:deDE?de(x.name,x.nameDe):x.name,[key+"id"]:x.id,[key+"rank"]:"I",[key+"mana"]:asMana(x.cost),
        [key+"ready"]:deDE?"Ja":"Yes",[key+"trigger"]:timing(x,lang),[key+"effect"]:deDE?x.effect??"":x.effectEn??"",
        [key+"range"]:deDE?x.range:x.rangeEn??""
       });
     }
   }
   return val;
 }
 async function portrait(pdf,lang,jpeg){
   const {PDFString,StandardFonts,rgb}=host.PDFLib, page=pdf.getPage(0),ctx=pdf.context;
   const field=pdf.getForm().createButton("portraitImage");
   const font=await pdf.embedFont(StandardFonts.Helvetica);
   const label=lang==="de"?"Porträt einfügen":"Insert portrait";
   const [x,y,size]=shape().portrait;
   field.addToPage(label,page,{x,y,width:size,height:size,font,borderWidth:0,textColor:rgb(.10,.29,.34),backgroundColor:rgb(.965,.985,.99)});
   const widget=field.acroField.getWidgets()[0],mk=widget.getAppearanceCharacteristics().dict;
   field.acroField.dict.set(name("TU"),PDFString.of(label));
   if(jpeg){
     const pic=await pdf.embedJpg(jpeg);
     field.setImage(pic);
     const icon=widget.dict.lookup(name("AP")).get(name("N"));
     if(icon)mk.set(name("I"),icon);
     mk.set(name("TP"),ctx.obj(1));
   }
   mk.set(name("IF"),ctx.obj({SW:name("A"),S:name("P"),A:[.5,.5],FB:true}));
   widget.dict.set(name("A"),ctx.obj({S:name("JavaScript"),JS:PDFString.of(
     "try { if (typeof position !== 'undefined' && typeof position.iconOnly !== 'undefined') event.target.buttonPosition = position.iconOnly; } catch (e) {} try { event.target.buttonImportIcon(); } catch (e) { app.alert('Replace the portrait with the Aranami generator if this PDF app cannot import an image.'); }"
   )}));
 }
 async function make({vals,portraitJpeg,lang="de"}){
   if(!Object.hasOwn(outputFiles,lang))throw Error("Unbekannte Bogensprache.");
   const {PDFDocument,PDFHexString,PDFString,StandardFonts,rgb}=host.PDFLib;
   const pdf=await PDFDocument.load(await readTemplate(lang),{updateMetadata:false}), pages=pdf.getPages(), form=pdf.getForm();
   if(pages.length!==4||form.getFields().length)throw Error("Falsche Aranami-Bogenvorlage.");
   pdf.catalog.set(name("KanoriaUnderwaterFormV1"),name(lang));
   pdf.catalog.set(name("Lang"),PDFString.of(lang));
   pdf.setTitle(lang==="de"?"Tides of Aranami | Ausfüllbarer Charakterbogen":"Tides of Aranami | Fillable Character Sheet");
   const font=await pdf.embedFont(StandardFonts.Helvetica),glyphs=new Set(font.getCharacterSet());
   const ink=rgb(.045,.15,.19), labelIndex=lang==="de"?1:2;
   for(const [i,group] of shape().pages.entries()){
     for(const row of group){
       const [key,,,[x,y,width,height],max=80,multi=false]=row;
       const field=form.createTextField(key);
       field.setMaxLength(max); if(multi)field.enableMultiline();
       field.acroField.dict.set(name("TU"),PDFString.of(row[labelIndex]));
       field.addToPage(pages[i],{x,y,width,height,font,textColor:ink,borderWidth:0,backgroundColor:rgb(.996,.997,.995)});
       const mk=field.acroField.getWidgets()[0].getAppearanceCharacteristics()?.dict;
       mk?.delete(name("BG"));
       const raw=Array.from(String(vals[key]??"")).slice(0,max).join("").replace(/[\x00-\x09\x0B\x0C\x0E-\x1F]/g,"");
       const printable=Array.from(raw).map(c=>c==="\n"&&multi||glyphs.has(c.codePointAt(0))?c:c==="\n"||c==="\r"?" ":"?").join("");
       if(printable)field.setText(printable);
       const fit=multi?8.2:Math.min(height-3,9.3,(width-4)/Math.max(1,font.widthOfTextAtSize(printable,1)));
       field.setFontSize(Math.max(4.5,fit));field.updateAppearances(font);
       if(raw&&raw!==printable)field.acroField.setValue(PDFHexString.fromText(raw));
     }
   }
   await portrait(pdf,lang,portraitJpeg);
   return pdf.save({updateFieldAppearances:false});
 }
 async function repair(bytes,jpeg,fallback){
   const {PDFDocument,PDFTextField,PDFButton}=host.PDFLib;
   const input=await PDFDocument.load(bytes,{updateMetadata:false});
   const lang=input.catalog.get(name("KanoriaUnderwaterFormV1"))?.asString()?.slice(1);
   if(!Object.hasOwn(outputFiles,lang))return fallback(bytes,jpeg);
   const form=input.getForm(), fields=shape().pages.flat(), vals={};
   if(input.getPageCount()!==4||form.getFields().length!==fields.length+1||!(form.getFieldMaybe("portraitImage") instanceof PDFButton))throw Error("Nicht der ausfüllbare Aranami-Originalbogen.");
   // Read only plain known field values. Rebuild from clean blank art so user PDFs never carry arbitrary actions/attachments into exports.
   for(const [key] of fields){
     const f=form.getFieldMaybe(key);
     if(!(f instanceof PDFTextField))throw Error("Diese PDF besitzt nicht das erwartete Aranami-Formular.");
     vals[key]=f.getText()??"";
   }
   return make({vals,portraitJpeg:jpeg,lang});
 }
 host.KanoriaUnderwater=Object.freeze({defaults,make,repair});
})(globalThis);
