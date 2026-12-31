/* Kanoria's optional Level-1 Magic & Mana record. */
globalThis.addKanoriaManaPage=async function(pdf,build){
 const {PDFName,PDFString,StandardFonts,rgb}=PDFLib;
 const name=PDFName.of,form=pdf.getForm();
 const page=pdf.addPage([595.2756,841.8898]), W=page.getWidth(), H=page.getHeight();
 const body=await pdf.embedFont(StandardFonts.Helvetica), bold=await pdf.embedFont(StandardFonts.HelveticaBold), title=await pdf.embedFont(StandardFonts.TimesRomanBold);
 const ink=rgb(.07,.17,.24), teal=rgb(.09,.34,.40), line=rgb(.68,.77,.77), paper=rgb(.96,.97,.95), brass=rgb(.66,.44,.25);
 page.node.set(name("KanoriaManaSheetV1"),pdf.context.obj(true));
 function text(s,x,top,size,font=body,color=ink){page.drawText(s,{x,y:H-top,size,font,color});}
 function verse(s,x,top,width,size=9.7,maxLines=3){
  let y=top,row="",count=0;
  const draw=()=>{text(row,x,y,size);y+=size*1.35;count++;};
  for(const word of s.split(" ")){const test=row?row+" "+word:word;if(row&&body.widthOfTextAtSize(test,size)>width){draw();row=word;}else row=test;}
  if(row)draw();
  if(count>maxLines)throw new Error("Mana-Regelhinweis passt nicht in den PDF-Satz.");
  return y;
 }
 function fill(label,key,value,x,top,width,height=24,max=60,multi=false){
  text(label,x,top-5,8,bold,teal);
  const a=form.createTextField("kanoriaMana_"+key);
  if(multi)a.enableMultiline();
  a.setMaxLength(max);a.enableSpellChecking();
  a.acroField.dict.set(name("TU"),PDFString.of(label));
  a.addToPage(page,{x,y:H-top-height,width,height,font:body,textColor:ink,
      borderColor:line,backgroundColor:rgb(.994,.997,.996),borderWidth:.6});
  const val=String(value??"").slice(0,max);
  if(val){
   const glyphs=new Set(body.getCharacterSet());
   const visual=Array.from(val).map(c=>c==="\n"||c==="\r"||glyphs.has(c.codePointAt(0))?c:"?").join("");
   a.setText(visual);
   const maxFont=height>=48?8.6:height>=25?9.0:10;
   // Long real atlas effects are shown at a bounded fitting size.
   const fsize=height>=48?(val.length>310?7.2:val.length>220?7.8:8.6):maxFont;
   a.setFontSize(fsize);a.updateAppearances(body);
   if(visual!==val)a.acroField.setValue(PDFLib.PDFHexString.fromText(val));
  }
  return a;
 }
 function strip(label,top){
  page.drawRectangle({x:40,y:H-top-10,width:515,height:21,color:paper});
  text(label,48,top+3,9,bold,teal);
 }
 const draft=build??{};
 text("OCEAN SOVEREIGNS  /  KANORIA",40,39,9,bold,teal);
 text("Magie & Mana",40,80,31,title);
 text("OPTIONALE REGELN  /  ZAUBERPROTOKOLL",40,100,9,bold,teal);
 page.drawLine({start:{x:40,y:H-112},end:{x:555,y:H-112},thickness:.8,color:teal});
 page.drawCircle({x:523,y:H-56,size:24,borderColor:line,borderWidth:.7});
 page.drawCircle({x:523,y:H-56,size:18,borderColor:brass,borderWidth:.55});
 page.drawCircle({x:523,y:H-56,size:4,color:teal});
 strip("01  MANA UND VORBEREITUNG",137);
 fill("Mana aktuell","current",draft.spells?3:"",40,166,86,24,2);
 fill("Mana maximal","max",draft.spells?3:"",143,166,88,24,2);
 fill("Vorbereitet / Plätze","prepared",draft.spells?"2 / 2":"",247,166,110,24,10);
 fill("Letzte Hafenrast","rest","",373,166,182,24,40);
 verse("Mana bleibt von Pulse getrennt. Bezahle vor dem Wurf; maximal ein Zauber pro Kampfrunde. Im sicheren Hafen füllt eine ruhige Arbeitsphase Mana höchstens einmal in 24 Stunden auf.",40,208,510);
 strip("02  ERSTE BEKANNTE UND VORBEREITETE FORMEL",253);
 strip("03  ZWEITE BEKANNTE UND VORBEREITETE FORMEL",516);
 for(let i=0;i<2;i++){
  const at=i===0?282:545, k=i+1, s=draft.spells?.[i];
  const timing=({Action:"Aktion",Reaction:"Reaktion",Work:"Arbeitsphase"})[s?.timing]??s?.timing;
  const price=s?.cost??"";
  fill("Zaubername","spell"+k,s?.name,40,at,300,26,82);
  fill("Tradition","tradition"+k,s?.school,355,at,200,26,70);
  fill("Atlas-ID","id"+k,s?.id,40,at+51,116,22,44);
  fill("Zeitpunkt","timing"+k,timing,171,at+51,109,22,40);
  fill("Kosten","cost"+k,price,294,at+51,112,22,38);
  fill("Mindeststufe","level"+k,s?.level,420,at+51,135,22,2);
  fill("Probe","roll"+k,s?.roll,40,at+102,247,24,64);
  fill("Reichweite","range"+k,s?.range,302,at+102,253,24,64);
  fill("Wirkung oder Notizen aus dem Atlas","effect"+k,"",40,at+151,515,29,170,true);
  fill("Zaubernotiz","notes"+k,"",40,at+195,515,26,125,true);
 }
 text("KANORIA  /  OPTIONALES MAGIE-PROTOKOLL",40,801,8,bold,teal);
 text("Grundregelwerk Z1–Z3 · Spell Atlas: genaue Zauberwirkung.",40,815,7.8,body,ink);
 text("03",540,815,8,bold,teal);
 return page;
};
