/* Kanoria portrait widget: a visible local image appearance and manual import action. */
globalThis.addKanoriaPortrait = async function(pdf, jpeg){
  const {PDFName,PDFString,StandardFonts}=globalThis.PDFLib;
  const form=pdf.getForm(), page=pdf.getPage(0), name=PDFName.of;
  const logoBox={x:428,y:page.getHeight()-101,width:60,height:72};
  // The original PDF labels this field "Crowns". Keep its technical name
  // and its widget position, changing only the visible label to the agreed unit.
  const labelFont=await pdf.embedFont(StandardFonts.HelveticaBold);
  page.drawRectangle({x:293.8,y:page.getHeight()-326.2,width:31.5,height:9.1,color:PDFLib.rgb(1,1,1)});
  page.drawText("KR",{x:294,y:page.getHeight()-324,size:8.4,font:labelFont,color:PDFLib.rgb(18/255,86/255,105/255)});
  form.getTextField("crowns").acroField.dict.set(name("TU"),PDFString.of("KR"));
  const field=form.createButton("portraitImage");
  const font=await pdf.embedFont(StandardFonts.Helvetica);
  field.addToPage("Portrait",page,{
    ...logoBox,font,borderWidth:.7,
    borderColor:PDFLib.rgb(.45,.57,.60),backgroundColor:PDFLib.rgb(.93,.95,.95),textColor:PDFLib.rgb(.16,.29,.33)
  });
  const widget=field.acroField.getWidgets()[0], ctx=pdf.context;
  field.acroField.dict.set(name("TU"),PDFString.of("Character portrait (manual image import in compatible PDF desktop apps)"));
  // An ordinary appearance stream is rendered without requiring PDF JavaScript.
  // Import is only offered on user activation, never on document open.
  if(jpeg){
    const pic=await pdf.embedJpg(jpeg);
    field.setImage(pic);
    const mk=widget.getAppearanceCharacteristics().dict;
    const appearance=widget.dict.lookup(name("AP")).get(name("N"));
    if(appearance)mk.set(name("I"),appearance);
    mk.set(name("TP"),ctx.obj(1)); // icon only
  }
  widget.getAppearanceCharacteristics().dict.set(name("IF"),ctx.obj({SW:name("A"),S:name("P"),A:[.5,.5],FB:true}));
  // Adobe Acrobat JavaScript API: omitted filename opens its own local file dialog.
  const js=PDFString.of("try { event.target.buttonImportIcon(); } catch (e) { app.alert('This PDF app cannot import a portrait. Use Adobe Acrobat Desktop or replace the portrait in the Kanoria generator.'); }");
  widget.dict.set(name("A"),ctx.obj({S:name("JavaScript"),JS:js}));
  return field;
};
