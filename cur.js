(function(){
var R={USD:1,EUR:0.9342,RUB:83.21},cur,lang;
try{lang=localStorage.getItem('sv_lang');cur=localStorage.getItem('sv_cur');var s=JSON.parse(localStorage.getItem('sv_rates')||'null');if(s&&s.EUR>0&&s.RUB>0){R.EUR=+s.EUR;R.RUB=+s.RUB}}catch(e){}
if(!R[cur])cur=lang==='ru'?'RUB':'USD';
fetch('/data/rates.json',{cache:'no-cache'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.EUR>0&&j.RUB>0)localStorage.setItem('sv_rates',JSON.stringify(j))}).catch(function(){});
function one(m,n){var v=parseFloat(n.replace(/,/g,''))*R[cur];return cur==='EUR'?'\u20ac'+Math.round(v).toLocaleString('en-GB'):(Math.round(v/10)*10).toLocaleString('en-GB')+' \u20bd'}
function conv(t){return t.replace(/\$\s?(\d[\d,]*(?:\.\d+)?)/g,one)}
function walk(n){if(n.nodeType===3){var p=n.parentNode;if(p&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)&&n.nodeValue.indexOf('$')>-1){var v=conv(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}return}
 if(n.nodeType!==1||/^(SCRIPT|STYLE)$/.test(n.nodeName))return;for(var c=n.firstChild;c;c=c.nextSibling)walk(c)}
function start(){
 if(window.top===window){var bar=document.querySelector('header.bar .in');if(bar){var s=document.createElement('select');s.className='cur';s.setAttribute('aria-label','Currency');
  s.style.cssText='font:600 13px Lora,Georgia,serif;background:#fff;border:1px solid #d9d2c7;border-radius:6px;padding:6px 4px;margin-left:6px;cursor:pointer;color:inherit;width:auto';
  ['USD','EUR','RUB'].forEach(function(c){var o=document.createElement('option');o.value=o.textContent=c;o.selected=c===cur;s.appendChild(o)});
  s.onchange=function(){try{localStorage.setItem('sv_cur',s.value)}catch(e){}location.reload()};var b=bar.querySelector('.lang');b?b.parentNode.insertBefore(s,b):bar.appendChild(s)}}
 if(cur==='USD')return;
 var q=[],t=0;function later(n){q.push(n);if(!t)t=setTimeout(function(){t=0;q.splice(0).forEach(walk)},30)}
 later(document.body);
 new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='childList')m.addedNodes.forEach(later);else later(m.target)})}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',start);else start();
})();
