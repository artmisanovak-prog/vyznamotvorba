export function geometry(u,r=1){if(!Number.isFinite(u)||!Number.isFinite(r)||r<0)throw Error("Neplatná geometrie");const a=u*Math.PI/180;return {x:-r*Math.cos(a),y:r*Math.sin(a)}}

export function opposite(u){if(!Number.isInteger(u)||u<0||u>=360||u%30!==0)throw Error("Neplatný úhel");return (u+180)%360}

export function neighbors(u){opposite(u);return [(u+330)%360,(u+30)%360]}

export function validateManifest(m,c){if(m.schema_version!==1||m.jev!=="zajic"||m.jazyk!=="cs"||!Array.isArray(m.reprezentace)||m.reprezentace.length!==2)throw Error("Neplatný manifest");for(const [id,typ,cesta] of [["zajic-obraz","ilustrace","doma/ilustrace/zajic.jpg"],["zajic-text","kriva_pohadka","doma/kriva_pohadka/zajic.txt"]]){const r=m.reprezentace.find(x=>x.id===id),a=c.chráněné_originály.find(x=>x.cesta===cesta);if(!r||!a||r.typ!==typ||r.cesta!==cesta||r.verze!==a.git_blob_sha1||r.velikost!==a.velikost)throw Error("Nesoulad originálu: "+id)}return m}

export function createSession(m,id,at){return {schema_version:1,jev:m.jev,id,zdroje:Object.fromEntries(m.reprezentace.map(r=>[r.id,r.verze])),rezim:"analyzuji",zaznamy:[],udalosti:[],vytvoreno:at,revize:0}}

export function validateSession(s,m,c,source){const fail=()=>{throw Error("Neplatná nebo nekompatibilní pracovní relace")};const validId=x=>typeof x==="string"&&/^[a-zA-Z0-9_-]{1,100}$/.test(x);const date=x=>typeof x==="string"&&Number.isFinite(Date.parse(x));if(!s||s.schema_version!==1||s.jev!==m.jev||!validId(s.id)||!date(s.vytvoreno)||!c.implementace.režimy.includes(s.rezim)||!Array.isArray(s.zaznamy)||!Array.isArray(s.udalosti)||s.revize!==s.udalosti.length||s.zaznamy.length>10000||s.udalosti.length>20000)fail();if(!s.zdroje||Object.keys(s.zdroje).length!==m.reprezentace.length||m.reprezentace.some(r=>s.zdroje[r.id]!==r.verze))fail();const seen=new Set();for(const z of s.zaznamy){if(!z||!validId(z.id)||seen.has(z.id)||!date(z.cas)||z.puvod!=="ruční záznam"||!c.implementace.režimy.includes(z.rezim)||typeof z.text!=="string"||!z.text.trim()||z.text.length>20000||!(z.uhel===null||c.geometrie.úhly.some(a=>a.stupně===z.uhel))||!(z.vrstva===null||c.geometrie.vrstevnice.includes(z.vrstva)))fail();seen.add(z.id);if(z.fragment!==null){const f=z.fragment;if(!f||f.reprezentace!=="zajic-text"||f.verze!==s.zdroje["zajic-text"]||!Number.isInteger(f.od)||!Number.isInteger(f.do)||f.od<0||f.do<=f.od||f.do>source.length||source.slice(f.od,f.do)!==f.text)fail()}}
let mode="analyzuji";const recorded=new Set();for(let i=0;i<s.udalosti.length;i++){const e=s.udalosti[i];if(!e||e.revize!==i+1||!date(e.cas))fail();if(e.operace==="rezim"){if(e.pred!==mode||!c.implementace.režimy.includes(e.po)||e.pred===e.po)fail();mode=e.po}else if(e.operace==="zaznam"){const z=s.zaznamy.find(x=>x.id===e.vystup);if(!z||recorded.has(z.id)||z.rezim!==mode||z.cas!==e.cas)fail();recorded.add(z.id)}else fail()}if(mode!==s.rezim||recorded.size!==s.zaznamy.length)fail();return s}

export function changeMode(s,mode,at){if(s.rezim===mode)return s;return {...s,rezim:mode,revize:s.revize+1,udalosti:[...s.udalosti,{revize:s.revize+1,operace:"rezim",cas:at,pred:s.rezim,po:mode}]}}

export function addRecord(s,input,id,at){const z={id,cas:at,puvod:"ruční záznam",rezim:s.rezim,text:input.text,uhel:input.uhel,vrstva:input.vrstva,fragment:input.fragment};return {...s,zaznamy:[...s.zaznamy,z],revize:s.revize+1,udalosti:[...s.udalosti,{revize:s.revize+1,operace:"zaznam",cas:at,vystup:id}]}}

export function storageKey(id){if(!/^[a-zA-Z0-9_-]{1,100}$/.test(id))throw Error("Neplatné ID relace");return "vyznamotvorba:relace:"+id}

export function saveSession(storage,s,expected){const k=storageKey(s.id),actual=storage.getItem(k);if(actual!==expected)throw Error("Relace byla změněna jinde. Obnov stránku nebo otevři jinou relaci.");const raw=JSON.stringify(s);storage.setItem(k,raw);return raw}
export async function loadMaterial(root,fetcher=fetch){
 const get=async path=>{const r=await fetcher(new URL(path,root));if(!r.ok)throw Error("Nelze načíst "+path+" ("+r.status+")");return r};
 const c=await (await get("doma/konfigurace/kontrakt.json")).json();
 const m=validateManifest(await (await get("doma/data/zajic.json")).json(),c);
 const buffers=await Promise.all(m.reprezentace.map(async r=>{
 const b=new Uint8Array(await (await get(r.cesta)).arrayBuffer());
 const prefix=new TextEncoder().encode("blob "+b.length+"\0");
 const bytes=new Uint8Array(prefix.length+b.length);bytes.set(prefix);bytes.set(b,prefix.length);
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-1",bytes)),x=>x.toString(16).padStart(2,"0")).join("");
 if(b.length!==r.velikost||hash!==r.verze)throw Error("Originál neodpovídá evidované verzi: "+r.cesta);
 return b;
 }));
 return {c,m,text:new TextDecoder("utf-8",{fatal:true,ignoreBOM:true}).decode(buffers[m.reprezentace.findIndex(r=>r.id==="zajic-text")]),image:new Blob([buffers[m.reprezentace.findIndex(r=>r.id==="zajic-obraz")]],{type:"image/jpeg"})};
}
