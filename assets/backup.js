(function(){'use strict';
const prefix=k=>/^(cw|cyberwiki)/i.test(k);
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x)&&Object.getPrototypeOf(x)===Object.prototype;
const safe=(x,depth=0)=>{if(depth>35)throw Error('Profundidad excesiva');if(Array.isArray(x)){if(x.length>200000)throw Error('Lista excesiva');x.forEach(v=>safe(v,depth+1));return}if(plain(x)){if(Object.keys(x).length>100000)throw Error('Objeto excesivo');for(const [k,v] of Object.entries(x)){if(k==='__proto__'||k==='constructor'||k==='prototype')throw Error('Clave peligrosa');safe(v,depth+1)}return}if(x===null||typeof x==='string'||typeof x==='boolean'||typeof x==='number'&&Number.isFinite(x))return;throw Error('Tipo no permitido')};
const modules={
'cw-done':v=>plain(v)&&Object.values(v).every(x=>typeof x==='boolean'),
'cw-notes':v=>plain(v)&&Object.values(v).every(x=>typeof x==='string'),
'cw07-gates':v=>plain(v)&&Object.values(v).every(x=>typeof x==='boolean'),
'cw07-progress':v=>plain(v)&&plain(v.results)&&plain(v.gates)&&Object.values(v.results).every(r=>plain(r)&&Number.isInteger(r.attempts)&&r.attempts>=0&&Number.isInteger(r.best)&&r.best>=0&&r.best<=30&&Number.isInteger(r.last)&&r.last>=0&&r.last<=30&&typeof r.date==='string')&&Object.values(v.gates).every(n=>Number.isInteger(n)&&n>=0&&n<=4),
'cw05-checks':v=>plain(v)&&Object.values(v).every(x=>typeof x==='boolean'||plain(x)||Array.isArray(x)),
'cw05-quiz':v=>plain(v),
'cw05-cards':v=>plain(v),
'cw06-state':v=>plain(v)&&typeof v.tab==='string'&&typeof v.category==='string'&&typeof v.level==='string'&&typeof v.mode==='string'&&Number.isInteger(v.size)&&Array.isArray(v.order)&&Number.isInteger(v.pos)
};
function validate(input){if(!plain(input)||input.format!=='CyberWiki-backup'||![1,2,3].includes(input.version)||!plain(input.data))throw Error('Formato de copia no reconocido');if(JSON.stringify(input).length>12_000_000||Object.keys(input.data).length>200)throw Error('Copia demasiado grande');const parsed={};for(const [k,v] of Object.entries(input.data)){if(!prefix(k)||k.length>120)throw Error('Clave no permitida: '+k);if(typeof v!=='string'||v.length>8_000_000)throw Error('Valor no válido: '+k);let obj;try{obj=JSON.parse(v)}catch{throw Error('JSON incorrecto: '+k)}safe(obj);if(modules[k]&&!modules[k](obj))throw Error('Estructura inválida en '+k);parsed[k]=v}return parsed}
function snapshot(){const data={};for(let i=0;i<localStorage.length;i++){let k=localStorage.key(i);if(prefix(k))data[k]=localStorage.getItem(k)}return {format:'CyberWiki-backup',version:3,createdAt:new Date().toISOString(),data}}
function download(o,name){let a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(o,null,2)],{type:'application/json'}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
window.CWBackup={download(){download(snapshot(),'CyberWiki-copia-completa.json')},validate,async importFile(file){if(!file||file.size>12_000_000)throw Error('Archivo demasiado grande');let parsed=validate(JSON.parse(await file.text()));let previous=snapshot();download(previous,'CyberWiki-antes-de-importar.json');try{for(const [k,v] of Object.entries(parsed))localStorage.setItem(k,v)}catch(e){for(const k of Object.keys(parsed))if(!(k in previous.data))localStorage.removeItem(k);for(const [k,v] of Object.entries(previous.data))localStorage.setItem(k,v);throw Error('Fallo al importar; se restauró la copia previa')}return true}};
})();