/* Add the trade technique to the spare space after removal of page 2’s duplicate name. */
globalThis.addKanoriaCareerField=async function(pdf,value){
  const {PDFName,PDFString,PDFHexString,StandardFonts,rgb}=globalThis.PDFLib;
  const page=pdf.getPage(1),form=pdf.getForm(),h=page.getHeight(),name="careerTechnique";
  const label=await pdf.embedFont(StandardFonts.HelveticaBold),body=await pdf.embedFont(StandardFonts.Helvetica);
  const marker=PDFName.of("KanoriaCareerFieldV1"),ink=rgb(18/255,86/255,105/255),muted=rgb(.20,.33,.36);
  let field=form.getFieldMaybe(name);
  if(!field){
    field=form.createTextField(name);
    field.setMaxLength(60);
    field.enableSpellChecking();
    field.acroField.dict.set(PDFName.of("TU"),PDFString.of("Berufstechnik"));
    field.addToPage(page,{x:123.65,y:h-133.35,width:233.35,height:19.35,font:body,
      textColor:rgb(.08,.14,.17),backgroundColor:rgb(.97,.98,.98),borderColor:rgb(.64,.74,.75),borderWidth:.65});
  }
  if(!page.node.get(marker)){
    page.drawText("Berufstechnik",{x:40,y:h-129,font:label,color:ink,size:8.4});
    page.drawText("Ein Einsatz je Szene.",{x:380,y:h-122.7,font:body,color:muted,size:8});
    page.drawText("Am Spieltisch markieren.",{x:380,y:h-133.1,font:body,color:muted,size:8});
    page.node.set(marker,pdf.context.obj(true));
  }
  const raw=String(value??"").slice(0,60), supported=new Set(body.getCharacterSet());
  const visible=Array.from(raw).map(c=>supported.has(c.codePointAt(0))?c:"?").join("");
  const fitted=223/Math.max(1,body.widthOfTextAtSize(visible,1));
  field.setText(visible);
  field.setFontSize(Math.min(9.7,fitted));
  field.updateAppearances(body);
  if(raw!==visible)field.acroField.setValue(PDFHexString.fromText(raw));
};
