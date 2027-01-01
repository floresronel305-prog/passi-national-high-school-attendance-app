/* Three-way merge: base = last synced, local = this device, server = cloud. Only real changes are applied. */
const plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const canon=v=>Array.isArray(v)?'['+v.map(canon)+']':plain(v)?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canon(v[k]))+'}':String(JSON.stringify(v));
export const same=(a,b)=>canon(a)===canon(b);
/* {date:marks} split into {'2027-01':{date:marks}} so each month is its own cloud document */
export const byMonth=records=>{const out={};for(const [d,v] of Object.entries(records||{}))(out[d.slice(0,7)]=out[d.slice(0,7)]||{})[d]=v;return out};
export function merge(base,local,server){
 if(local===undefined&&base===undefined)return server;
 if(same(local,base))return server;
 if(server===undefined&&base===undefined)return local;
 if(same(server,base)||same(server,local))return local;
 if(Array.isArray(local)&&Array.isArray(server)){
  /* students are matched by id; announcements and schedule rows by their content */
  const key=x=>x&&x.id!==undefined?'#'+x.id:canon(x),map=a=>new Map((a||[]).map(x=>[key(x),x]));
  const B=map(base),L=map(local),S=map(server),out=[];
  for(const k of new Set([...S.keys(),...L.keys()])){const v=merge(B.get(k),L.get(k),S.get(k));if(v!==undefined)out.push(v)}
  return out;
 }
 if(plain(local)&&plain(server)){
  const out={},b=plain(base)?base:{};
  for(const k of new Set([...Object.keys(server),...Object.keys(local)])){const v=merge(b[k],local[k],server[k]);if(v!==undefined)out[k]=v}
  return out;
 }
 return local;
}
