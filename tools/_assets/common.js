'use strict';
window.EPH={
 $:id=>document.getElementById(id),
 el:(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e},
 download:(name,data,type)=>{const url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)},
 csv:rows=>rows.map(row=>row.map(v=>{let s=String(v??'');if(typeof v==='string'&&/^[\s]*[=+\-@\t\r\n]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n'),
 copy:async(text,field)=>{try{await navigator.clipboard.writeText(text);return true}catch{if(field){field.focus();field.select();try{return document.execCommand('copy')}catch{}}return false}},
 metric:(container,name,val)=>{const e=EPH.el('div',undefined,'metric');e.append(EPH.el('span',name),EPH.el('strong',String(val)));container.append(e)}
};
const theme=document.querySelector('[data-theme-toggle]');if(theme){const sync=()=>{const d=document.documentElement.dataset.theme==='dark';theme.textContent=d?'Light mode':'Dark mode';theme.setAttribute('aria-pressed',String(d));theme.hidden=false};sync();theme.addEventListener('click',()=>{const d=document.documentElement.dataset.theme!=='dark';if(d)document.documentElement.dataset.theme='dark';else delete document.documentElement.dataset.theme;try{localStorage.setItem('eph.theme.v1',d?'dark':'light')}catch{}sync()})}
