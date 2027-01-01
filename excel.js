'use strict';
/* Excel (.xlsx) import and export with no outside library, so it also works offline. */
(()=>{
const enc=new TextEncoder,dec=new TextDecoder;
const xml=v=>String(v).replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const CRC=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0});
const crc=b=>{let c=~0;for(const x of b)c=CRC[(c^x)&255]^(c>>>8);return ~c>>>0};
const col=i=>(i>25?col(Math.floor(i/26)-1):'')+String.fromCharCode(65+i%26);

/* zip without compression */
function zip(files){
 const parts=[],dir=[];let at=0;
 for(const [name,text] of files){
  const n=enc.encode(name),d=enc.encode(text),sum=crc(d);
  const head=(sig,len,off)=>{const v=new DataView(new ArrayBuffer(len));v.setUint32(0,sig,true);let p=off;v.setUint16(p,20,true);v.setUint32(p+10,sum,true);v.setUint32(p+14,d.length,true);v.setUint32(p+18,d.length,true);v.setUint16(p+22,n.length,true);return v};
  const local=head(0x04034b50,30,4),central=head(0x02014b50,46,6);central.setUint16(4,20,true);central.setUint32(42,at,true);
  parts.push(local,n,d);dir.push(central,n);at+=30+n.length+d.length;
 }
 const size=dir.reduce((a,p)=>a+p.byteLength,0),end=new DataView(new ArrayBuffer(22));
 end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,size,true);end.setUint32(16,at,true);
 return new Blob([...parts,...dir,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
/* sheets: [[name, rows]]. Text is written as plain strings, so nothing is ever run as a formula. */
function workbook(sheets){
 const NS='http://schemas.openxmlformats.org/',R=NS+'officeDocument/2006/relationships',top='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const sheet=rows=>`${top}<worksheet xmlns="${NS}spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="30" customWidth="1"/><col min="2" max="2" width="24" customWidth="1"/><col min="3" max="400" width="14" customWidth="1"/></cols><sheetData>${rows.map((r,i)=>`<row r="${i+1}">${r.map((v,j)=>{const at=`r="${col(j)}${i+1}"${i?'':' s="1"'}`;return typeof v=='number'?`<c ${at}><v>${v}</v></c>`:`<c ${at} t="inlineStr"><is><t xml:space="preserve">${xml(v??'')}</t></is></c>`}).join('')}</row>`).join('')}</sheetData></worksheet>`;
 const type='application/vnd.openxmlformats-officedocument.spreadsheetml.';
 return zip([
  ['[Content_Types].xml',`${top}<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${type}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${type}styles+xml"/>${sheets.map((s,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="${type}worksheet+xml"/>`).join('')}</Types>`],
  ['_rels/.rels',`${top}<Relationships xmlns="${NS}package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
  ['xl/workbook.xml',`${top}<workbook xmlns="${NS}spreadsheetml/2006/main" xmlns:r="${R}"><sheets>${sheets.map((s,i)=>`<sheet name="${xml(s[0])}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',`${top}<Relationships xmlns="${NS}package/2006/relationships">${sheets.map((s,i)=>`<Relationship Id="rId${i+1}" Type="${R}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="${R}/styles" Target="styles.xml"/></Relationships>`],
  ['xl/styles.xml',`${top}<styleSheet xmlns="${NS}spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1C2F80"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
  ...sheets.map((s,i)=>[`xl/worksheets/sheet${i+1}.xml`,sheet(s[1])])
 ]);
}
const give=(name,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
const lrn=x=>(I[x.id]||{}).lrn||'';

/* Uses the same search, class and date filters as the Reports screen */
window.exportExcel=()=>{
 const list=shown(),dates=Object.keys(R).filter(d=>(!from||d>=from)&&(!to||d<=to)&&list.some(x=>R[d][x.id])).sort();
 const avg=(x,n)=>{const v=Object.values((G[x.id]||{})[n]||{}).filter(g=>g!=null);return v.length?+(v.reduce((a,b)=>a+b,0)/v.length).toFixed(2):''};
 give('attendance-'+day()+'.xlsx',workbook([
  ['Summary',[['Name','Class','LRN',...ST.map(s=>s[0])],...list.map(x=>[x.n,cname(x),lrn(x),...tally(x,from,to)])]],
  ['Daily',[['Name','Class',...dates],...list.map(x=>[x.n,cname(x),...dates.map(d=>R[d][x.id]||'')])]],
  ['Grades',[['Name','Class','Q1','Q2','Q3','Q4'],...list.map(x=>[x.n,cname(x),...[1,2,3,4].map(n=>avg(x,n))])]]
 ]));
 toast('Excel file downloaded');
};
window.excelTemplate=()=>give('PNHS-students-template.xlsx',workbook([['Students',[['Name','Class','LRN','Sex','Parent / Guardian','Contact number','Sign-in email','Sign-in phone']]]]));

/* ---------- reading ---------- */
async function unzip(buf){
 const v=new DataView(buf),u=new Uint8Array(buf);let e=u.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;
 if(e<0)throw new Error('not a zip');
 let p=v.getUint32(e+16,true);const out={};
 for(let i=v.getUint16(e+10,true);i>0;i--){
  const method=v.getUint16(p+10,true),size=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),off=v.getUint32(p+42,true),name=dec.decode(u.subarray(p+46,p+46+nl));
  const start=off+30+v.getUint16(off+26,true)+v.getUint16(off+28,true),data=u.subarray(start,start+size);
  out[name]=async()=>method?await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text():dec.decode(data);
  p+=46+nl+v.getUint16(p+30,true)+v.getUint16(p+32,true);
 }
 return out;
}
async function readXlsx(file){
 const z=await unzip(await file.arrayBuffer()),doc=async n=>new DOMParser().parseFromString(await z[n](),'application/xml');
 const all=(n,t)=>[...n.getElementsByTagNameNS('*',t)],text=n=>all(n,'t').filter(t=>t.parentNode.localName!='rPh').map(t=>t.textContent).join('');
 const shared=z['xl/sharedStrings.xml']?all(await doc('xl/sharedStrings.xml'),'si').map(text):[];
 const first=all(await doc('xl/workbook.xml'),'sheet')[0];
 const rid=first.getAttribute('r:id'),rel=all(await doc('xl/_rels/workbook.xml.rels'),'Relationship').find(r=>r.getAttribute('Id')==rid);
 const target=rel.getAttribute('Target').replace(/^\//,'').replace(/^(?!xl\/)/,'xl/');
 return all(await doc(target),'row').map(row=>{const out=[];all(row,'c').forEach((c,i)=>{
  const ref=(c.getAttribute('r')||'').match(/^[A-Z]+/);const j=ref?[...ref[0]].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1:i;
  const t=c.getAttribute('t'),v=all(c,'v')[0]?.textContent??'';
  out[j]=t=='s'?shared[+v]??'':t=='inlineStr'?text(c):!t&&/e\+/i.test(v)?String(Number(v)):v});return out});
}
function readCsv(s){
 const rows=[[]];let cur='',q=false;s=s.replace(/^\ufeff/,'');const sep=(s.split('\n')[0].match(/;/g)||[]).length>(s.split('\n')[0].match(/,/g)||[]).length?';':',';
 for(let i=0;i<s.length;i++){const c=s[i];
  if(q){if(c=='"'){if(s[i+1]=='"'){cur+=c;i++}else q=false}else cur+=c}
  else if(c=='"')q=true;else if(c==sep){rows.at(-1).push(cur);cur=''}else if(c=='\n'){rows.at(-1).push(cur);rows.push([]);cur=''}else if(c!='\r')cur+=c}
 rows.at(-1).push(cur);return rows;
}
const COLS={n:/^(full ?name|name|pangalan|student( name)?|learner'?s? name)$/i,c:/^(class|section|grade and section|grade & section|grade\/section)$/i,lrn:/^lrn$/i,sex:/^(sex|gender|kasarian)$/i,guard:/^(parent|guardian|parent ?\/ ?guardian)$/i,phone:/^(contact( number| no\.?)?|phone|mobile)$/i,login_email:/^sign.?in email$/i,login_phone:/^sign.?in phone$/i};
window.importExcel=async file=>{
 if(!file)return;
 try{
  const rows=/\.csv$/i.test(file.name)?readCsv(await file.text()):await readXlsx(file);
  const clean=v=>String(v??'').trim();
  const h=rows.findIndex(r=>Array.from(r,clean).some(v=>COLS.n.test(v)));
  if(h<0)return toast('No "Name" column found in the first sheet.');
  const at={};Array.from(rows[h],clean).forEach((v,i)=>{for(const k in COLS)if(at[k]===undefined&&COLS[k].test(v))at[k]=i});
  const norm=v=>v.toLowerCase().replace(/\s+/g,' ');
  const seenLrn=new Set(S.map(lrn).filter(Boolean)),seen=new Set(S.map(x=>norm(x.n+'|'+(x.c||''))));
  const add=[];let skipped=0;
  for(const r of rows.slice(h+1)){
   const v={};for(const k in at)v[k]=clean(r[at[k]]);
   if(!v.n)continue;
   const key=norm(v.n+'|'+(v.c||''));
   if((v.lrn&&seenLrn.has(v.lrn))||seen.has(key)){skipped++;continue}
   seen.add(key);if(v.lrn)seenLrn.add(v.lrn);add.push(v);
  }
  if(!add.length)return toast(skipped?'All students are already on the list.':'No students in the file.');
  if(!confirm(`Add ${add.length} students?`+(skipped?` (${skipped} duplicates will be skipped)`:'')))return;
  const t=Date.now();let info=false;
  add.forEach((v,i)=>{S.push({id:t+i,n:v.n,c:v.c||''});const {n,c,...rest}=v;if(Object.values(rest).some(Boolean)){I[t+i]=rest;info=true}});
  save('students',S);if(info)save('info',I);draw();toast(add.length+' students imported');
 }catch(e){console.warn(e);toast('Cannot read the file. Use .xlsx or .csv.')}
};
})();
