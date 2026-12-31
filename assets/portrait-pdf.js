/* Kanoria portrait widget and local import for existing, compatible character sheets. */
function decorateKanoriaEdges(pdf){
  const {PDFName,rgb}=globalThis.PDFLib, key=PDFName.of("KanoriaEdgeDecorV1");
  const teal=rgb(.20,.42,.45), brass=rgb(.58,.42,.24), mist=rgb(.72,.81,.80);
  const point=(x,y)=>({x,y});
  for(const [index,page] of pdf.getPages().entries()){
    if(page.node.get(key))continue;
    const w=page.getWidth(),h=page.getHeight();
    for(const side of [-1,1]){
      const x=side<0?22:w-22, inwards=side<0?1:-1;
      const line=(x1,y1,x2,y2,color,thickness=.5)=>page.drawLine({start:point(x1,y1),end:point(x2,y2),thickness,color});
      line(x,h-111,x,108,mist,.55);
      line(x+3*inwards,h-154,x+3*inwards,155,teal,.35);
      for(const y of [h-95,89]){
        page.drawCircle({x,y,size:6.3,borderWidth:.4,borderColor:teal});
        line(x-8,y,x+8,y,brass,.55);line(x,y-8,x,y+8,brass,.55);
        page.drawCircle({x,y,size:1.55,color:brass});
        line(x-5,y+18,x+5,y+18,brass,.55);line(x-5,y-18,x+5,y-18,brass,.55);
      }
      // Alternating small tide marks and survey ticks, never entering content.
      const offset=index?24:0;
      for(let y=152+offset;y<h-151;y+=51){
        line(x-3,y,x+3,y,brass,.41);
        page.drawCircle({x:x-3.1*inwards,y:y+8,size:1.15,color:teal});
      }
    }
    page.node.set(key,pdf.context.obj(true));
  }
}
function dropUnreachablePdfObjects(pdf){
  const {PDFRef,PDFDict,PDFArray,PDFStream}=globalThis.PDFLib;
  const reachable=new Set(), visited=new WeakSet(), ctx=pdf.context;
  const visit=(v)=>{
    if(!v||typeof v!=="object")return;
    if(v instanceof PDFRef){
      const k=String(v);
      if(reachable.has(k))return;
      reachable.add(k);
      const target=ctx.lookup(v);
      if(!target)throw new Error("Unbekannte oder beschädigte PDF-Objektreferenz.");
      visit(target);return;
    }
    if(visited.has(v))return;
    visited.add(v);
    if(v instanceof PDFArray){v.asArray().forEach(visit);return;}
    if(v instanceof PDFDict){v.entries().forEach(([,item])=>visit(item));return;}
    if(v instanceof PDFStream)visit(v.dict);
  };
  Object.values(ctx.trailerInfo).forEach(visit);
  for(const [ref] of ctx.enumerateIndirectObjects())if(!reachable.has(String(ref)))ctx.delete(ref);
}
globalThis.addKanoriaPortrait = async function(pdf, jpeg){
  const {PDFName,PDFString,StandardFonts}=globalThis.PDFLib;
  const form=pdf.getForm(), page=pdf.getPage(0), name=PDFName.of;
  decorateKanoriaEdges(pdf);
  const borderWidth=.7;
  // pdf-lib includes its border by extending the widget left and down.
  // The actual annotation rectangle ends up exactly 72 × 72 pt.
  const logoBox={x:425+borderWidth,y:page.getHeight()-101+borderWidth,width:72-borderWidth,height:72-borderWidth};
  if(!page.node.get(name("KanoriaKRLabel"))){
    const labelFont=await pdf.embedFont(StandardFonts.HelveticaBold);
    page.drawRectangle({x:293.8,y:page.getHeight()-326.2,width:31.5,height:9.1,color:PDFLib.rgb(1,1,1)});
    page.drawText("KR",{x:294,y:page.getHeight()-324,size:8.4,font:labelFont,color:PDFLib.rgb(18/255,86/255,105/255)});
    page.node.set(name("KanoriaKRLabel"),pdf.context.obj(true));
  }
  form.getTextField("crowns").acroField.dict.set(name("TU"),PDFString.of("KR"));
  const old=form.getFields().find(f=>f.getName()==="portraitImage");
  if(old){
    if(!(old instanceof PDFLib.PDFButton))throw new Error("Unbekanntes Porträtfeld.");
    // pdf-lib's removeField removes an appearance ref, which can leave the
    // actual widget ref in page /Annots. Capture and explicitly remove it.
    const oldWidgetRefs=new Set(old.acroField.getWidgets().map(w=>pdf.context.getObjectRef(w.dict)).filter(Boolean).map(String));
    form.removeField(old);
    for(const pg of pdf.getPages()){
      const annots=pg.node.Annots();
      if(annots)for(let i=annots.size()-1;i>=0;i--)if(oldWidgetRefs.has(String(annots.get(i))))annots.remove(i);
    }
  }
  const field=form.createButton("portraitImage");
  const font=await pdf.embedFont(StandardFonts.Helvetica);
  field.addToPage("Portrait",page,{
    ...logoBox,font,borderWidth,
    borderColor:PDFLib.rgb(.45,.57,.60),backgroundColor:PDFLib.rgb(.93,.95,.95),textColor:PDFLib.rgb(.16,.29,.33)
  });
  const widget=field.acroField.getWidgets()[0], ctx=pdf.context;
  field.acroField.dict.set(name("TU"),PDFString.of("Character portrait (manual image import in compatible PDF desktop apps)"));
  // The AP remains visible in ordinary PDF viewers. The widget is icon-only
  // even when blank, so Acrobat can display a subsequently imported icon.
  if(jpeg){
    const pic=await pdf.embedJpg(jpeg);
    field.setImage(pic);
  }
  const mk=widget.getAppearanceCharacteristics().dict;
  const appearance=widget.dict.lookup(name("AP")).get(name("N"));
  if(appearance)mk.set(name("I"),appearance);
  mk.set(name("TP"),ctx.obj(1)); // icon only, including the blank template
  mk.set(name("IF"),ctx.obj({SW:name("A"),S:name("P"),A:[.5,.5],FB:true}));
  // A local file dialog only on user activation, never on document open.
  // Some PDF desktop apps expose buttonImportIcon but not the position enum.
  const js=PDFString.of("try { if (typeof position !== 'undefined' && typeof position.iconOnly !== 'undefined') event.target.buttonPosition = position.iconOnly; } catch (e) {} try { event.target.buttonImportIcon(); } catch (e) { app.alert('This PDF app cannot import a portrait. Use Adobe Acrobat Desktop or replace the portrait in the Kanoria generator.'); }");
  widget.dict.set(name("A"),ctx.obj({S:name("JavaScript"),JS:js}));
  return field;
};

globalThis.replaceKanoriaPortrait = async function(bytes, jpeg){
  const {PDFDocument,PDFName,PDFTextField,PDFCheckBox,PDFButton,PDFDict}=globalThis.PDFLib;
  if(bytes.length<5||bytes.length>12*1024*1024||String.fromCharCode(...bytes.subarray(0,5))!=="%PDF-")
    throw new Error("Bitte wähle eine Kanoria-PDF-Datei bis 12 MB.");
  const name=PDFName.of, portrait="portraitImage";
  const supplied=await PDFDocument.load(bytes,{updateMetadata:false});
  const template=await PDFDocument.load(Uint8Array.from(atob(KANORIA_RECORD_B64),c=>c.charCodeAt(0)),{updateMetadata:false});
  const valid=(f)=>f instanceof PDFTextField?"text":f instanceof PDFCheckBox?"check":f instanceof PDFButton?"button":"unknown";
  const fields=(p)=>new Map(p.getForm().getFields().map(f=>[f.getName(),f]));
  const securityError=()=>new Error("Diese PDF verwendet zusätzliche Aktionen oder Anhänge und wird nicht bearbeitet.");
  const incompatible=()=>new Error("Nicht der ausfüllbare zweiseitige Kanoria-Originalbogen. Druckkopien und fremde PDFs sind nicht kompatibel.");
  const pages=supplied.getPages(), expectedPages=template.getPages();
  if(pages.length!==2||expectedPages.length!==2)throw incompatible();
  if(supplied.catalog.get(name("OpenAction"))||supplied.catalog.get(name("AA")))throw securityError();
  const names=supplied.catalog.lookupMaybe(name("Names"),PDFDict);
  if(names?.get(name("JavaScript"))||names?.get(name("EmbeddedFiles")))throw securityError();
  if(supplied.getForm().acroForm.dict.get(name("XFA")))throw incompatible();
  const all=supplied.getForm().getFields(), inputFields=fields(supplied), sourceFields=fields(template);
  if(all.length!==inputFields.size||inputFields.size!==sourceFields.size+Number(inputFields.has(portrait)))throw incompatible();
  const refs=new Set(all.flatMap(f=>f.acroField.getWidgets()).map(w=>supplied.context.getObjectRef(w.dict)).filter(Boolean).map(String));
  const seen=new Set();
  for(let i=0;i<pages.length;i++){
    const p=pages[i],e=expectedPages[i];
    if(Math.abs(p.getWidth()-e.getWidth())>.05||Math.abs(p.getHeight()-e.getHeight())>.05||p.getRotation().angle!==e.getRotation().angle)throw incompatible();
    if(p.node.get(name("AA")))throw securityError();
    const annots=p.node.Annots()?.asArray()??[];
    for(const ref of annots){
      const widget=supplied.context.lookupMaybe(ref,PDFDict);
      const refId=String(ref);
      if(!widget||widget.get(name("Subtype"))?.toString()!=="/Widget"||!refs.has(refId)||seen.has(refId))throw incompatible();
      seen.add(refId);
    }
  }
  if(refs.size!==seen.size)throw incompatible();
  const signatures=(field,p)=>field.acroField.getWidgets().map(widget=>{
    const r=widget.getRectangle(),pageIndex=p.findPageForAnnotationRef(widget.dict.context.getObjectRef(widget.dict))?.ref;
    const position=p.getPages().findIndex(pg=>String(pg.ref)===String(pageIndex));
    return [position,r.x,r.y,r.width,r.height];
  });
  for(const [key,original] of sourceFields){
    const field=inputFields.get(key);
    if(!field||valid(field)!==valid(original))throw incompatible();
    if(field.acroField.dict.get(name("A"))||field.acroField.dict.get(name("AA")))throw securityError();
    if(field.acroField.getWidgets().some(w=>w.dict.get(name("A"))||w.dict.get(name("AA"))))throw securityError();
    const aa=signatures(field,supplied),bb=signatures(original,template);
    if(aa.length!==bb.length||aa.some((line,i)=>line.some((part,j)=>Math.abs(part-bb[i][j])>.3)))throw incompatible();
  }
  if(inputFields.get(portrait)&&valid(inputFields.get(portrait))!=="button")throw incompatible();
  await addKanoriaPortrait(supplied,jpeg);
  await supplied.flush();
  dropUnreachablePdfObjects(supplied);
  // Do not regenerate other form-field appearances or write their values.
  return supplied.save({updateFieldAppearances:false});
};
