var b=document.getElementById('menu');b.onclick=function(){b.setAttribute('aria-expanded',document.body.classList.toggle('open'))};
addEventListener('keydown',function(e){if(e.key==='Escape'){document.body.classList.remove('open');b.setAttribute('aria-expanded',false)}});
try{var ss=JSON.parse(localStorage.getItem('sb-hwfyvogqlvdmortlvfas-auth-token'));if(ss&&ss.access_token)document.querySelector('.signin').textContent='My account'}catch(e){}
document.querySelectorAll('.drop').forEach(function(dr){addEventListener('keydown',function(e){if(e.key==='Escape')dr.classList.add('shut')});dr.addEventListener('mouseleave',function(){dr.classList.remove('shut')});dr.addEventListener('focusout',function(e){if(!dr.contains(e.relatedTarget))dr.classList.remove('shut')})});
var sd=document.getElementById('sd'),sr=document.getElementById('sr');
if(sd){var day=function(n){return new Date(Date.now()+n*864e5).toISOString().slice(0,10)};sd.min=sr.min=day(0);sd.value=day(7);sr.value=day(14);sd.onchange=function(){sr.min=sd.value;if(sr.value&&sr.value<sd.value)sr.value=sd.value}}
document.querySelectorAll('iframe[data-auto]').forEach(function(f){f.setAttribute('scrolling','no');
function size(){try{var d=f.contentDocument;
var h=Math.ceil(d.documentElement.getBoundingClientRect().height);
if(d.querySelector('.ov.open'))h=Math.max(h,Math.min(720,innerHeight-40));
if(h>50&&Math.abs(h-f.offsetHeight)>0)f.style.height=h+'px'}catch(e){}}
function go(){size();try{new f.contentWindow.ResizeObserver(size).observe(f.contentDocument.body);f.contentDocument.addEventListener('click',function(){setTimeout(size,60)})}catch(e){}}
f.addEventListener('load',go);if(f.hasAttribute('data-q')&&location.search)f.src=f.getAttribute('src')+location.search;if(f.contentDocument&&f.contentDocument.readyState==='complete')go();setInterval(size,800)});

(function(){var bar=document.querySelector('.bar'),top=document.createElement('button');top.type='button';top.className='totop';top.setAttribute('aria-label','Back to top');top.innerHTML='&uarr;';document.body.appendChild(top);
top.onclick=function(){scrollTo(0,0)};function sc(){bar.classList.toggle('scrolled',scrollY>8);top.classList.toggle('on',scrollY>600)}addEventListener('scroll',sc,{passive:true});sc();
document.querySelectorAll('iframe.emb').forEach(function(f){var w=f.parentNode;w.classList.add('frame');
var d;try{d=f.contentDocument}catch(e){}var done=d&&d.readyState==='complete'&&d.URL!=='about:blank';if(!done)w.classList.add('loading');
var clear=function(){w.classList.remove('loading')};f.addEventListener('load',clear);setTimeout(clear,6000)});
var form=document.querySelector('form.search');if(!form)return;var a=form.querySelector('#sf'),b=form.querySelector('#st');
var s=document.createElement('button');s.type='button';s.className='swap';s.setAttribute('aria-label','Swap From and To');s.innerHTML='&#8644;';form.appendChild(s);
function place(){var x=a.parentNode,y=b.parentNode;var row=x.offsetTop===y.offsetTop;s.style.left=(row?y.offsetLeft-44:y.offsetLeft+y.offsetWidth-32)+'px';s.style.top=(row?y.offsetTop-9:y.offsetTop-9)+'px'}
place();addEventListener('resize',place);document.fonts&&document.fonts.ready.then(place);
var err=document.createElement('p');err.className='formerr';err.setAttribute('role','alert');err.hidden=true;form.appendChild(err);
s.onclick=function(){var t=a.value;a.value=b.value;b.value=t;err.hidden=true};
a.addEventListener('change',function(){err.hidden=true});b.addEventListener('change',function(){err.hidden=true});
form.addEventListener('submit',function(e){if(a.value===b.value){e.preventDefault();err.textContent='Choose two different airports.';err.hidden=false;b.focus()}})})();


(function(){var lang=null;try{lang=localStorage.getItem('sv_lang')}catch(e){}
function set(v){try{localStorage.setItem('sv_lang',v)}catch(e){return}if(v==='ru'||lang==='ru')location.reload()}
var b=document.querySelector('.lang');if(b){b.textContent=lang==='ru'?'EN':'RU';b.setAttribute('lang',lang==='ru'?'en':'ru');b.onclick=function(){set(lang==='ru'?'en':'ru')}}
var g=document.querySelectorAll('.htile'),sel=document.getElementById('hcity');function hc(v){g.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.c===v)});document.querySelectorAll('.hgroup').forEach(function(h){h.hidden=h.dataset.c!==v})}if(sel){sel.onchange=function(){hc(sel.value)};g.forEach(function(c){c.onclick=function(){sel.value=c.dataset.c;hc(sel.value)}})}
if(lang||!window.HTMLDialogElement)return;var d=document.createElement('dialog');d.className='ask';d.setAttribute('aria-labelledby','askh');
d.innerHTML='<h2 id="askh" lang="ru">Перейти на русский?</h2><p>Would you like to read this site in Russian?</p><button type="button" class="btn filled" value="ru" lang="ru">Да, на русском</button><button type="button" class="btn" value="en">No, stay in English</button>';
document.body.appendChild(d);d.querySelectorAll('button').forEach(function(x){x.onclick=function(){d.close();set(x.value);if(x.value==='en')lang='en'}});d.addEventListener('cancel',function(){set('en');lang='en'});d.showModal()})();

(function(){if(window.top!==window)return;var me=document.currentScript,root=me?me.src.replace(/site\.js.*$/,''):'/';var ru=false;try{ru=localStorage.getItem('sv_lang')==='ru'}catch(e){}
function L(a,b){return ru?b:a}
var btn=document.createElement('button');btn.type='button';btn.className='achat';btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label',L('Open the assistant','Открыть помощника'));
btn.innerHTML='<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M4 3h16a2 2 0 012 2v11a2 2 0 01-2 2H9l-5 4v-4a2 2 0 01-2-2V5a2 2 0 012-2z"/></svg>';
var box=null;
function set(open,focus){if(open&&!box){box=document.createElement('section');box.className='asst';box.setAttribute('aria-label',L('Assistant','Помощник'));
box.innerHTML='<div class="ahead"><b>'+L('Assistant','Помощник')+'</b><button type="button" aria-label="'+L('Close','Закрыть')+'">&times;</button></div><div id="alog" role="log" aria-live="polite" aria-label="'+L('Conversation','Разговор')+'" tabindex="0"></div><div id="achips" role="group" aria-label="'+L('Common questions','Частые вопросы')+'"></div><form id="af"><label class="sr" for="aq">'+L('Your question','Ваш вопрос')+'</label><input id="aq" maxlength="200" autocomplete="off"><button class="btn filled">'+L('Send','Отправить')+'</button></form><p class="afoot"><a href="'+root+'help/contact/">'+L('Contact us','Связаться с нами')+'</a><a href="'+root+'help/feedback/">'+L('Feedback','Отзывы')+'</a></p>';
document.body.appendChild(box);box.querySelector('.ahead button').onclick=function(){set(false,true)};box.addEventListener('keydown',function(e){if(e.key==='Escape')set(false,true)});
var s=document.createElement('script');s.src=root+'assistant.js?v=615e2f66';document.body.appendChild(s)}
if(box)box.hidden=!open;btn.setAttribute('aria-expanded',open?'true':'false');if(focus)(open?box.querySelector('#aq'):btn).focus()}
btn.onclick=function(){set(!box||box.hidden,true)};document.body.appendChild(btn);if(document.getElementById('openchat'))set(true)})();

(function(){var done={};function pre(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.target||a.pathname===location.pathname||done[a.pathname]||Object.keys(done).length>12)return;if(navigator.connection&&navigator.connection.saveData)return;done[a.pathname]=1;var l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l)}
addEventListener('pointerover',pre,{passive:true});addEventListener('touchstart',pre,{passive:true})})();

(function(){if(window.top!==window)return;try{if(localStorage.getItem('sv_lang')!=='ru'||localStorage.getItem('sv_ru_note'))return}catch(e){return}
var d=document.createElement('dialog');d.className='ask runote';d.setAttribute('aria-labelledby','runoteh');
d.innerHTML='<h2 id="runoteh">О переводе</h2><p>Некоторые слова и фразы в русской версии сайта ещё не проверены и могут быть неточными.</p><p><button type="button" class="btn filled">Понятно</button></p>';
document.body.appendChild(d);d.querySelector('button').onclick=function(){d.close()};d.addEventListener('close',function(){try{localStorage.setItem('sv_ru_note','1')}catch(e){}d.remove()});d.showModal()})();

;(function(){try{if(window.top!==window||localStorage.getItem('sv_cookie'))return}catch(e){return}
var d=document.createElement('div');d.setAttribute('role','region');d.setAttribute('aria-label','Cookies');d.className='noprint';
d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;z-index:60;max-width:640px;margin:0 auto;background:#fff;color:#2A1A1A;border:1px solid #5B0E16;border-radius:10px;box-shadow:0 10px 30px rgba(42,26,26,.22);padding:14px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;font-size:14px';
d.innerHTML='<p style="margin:0;flex:1;min-width:220px">This site keeps only what it needs to work: your sign-in, bookings and language. No advertising or tracking cookies.</p><a href="/legal/cookies/">Cookie details</a><button type="button" style="font:inherit;background:#5B0E16;color:#fff;border:0;border-radius:6px;padding:8px 22px;cursor:pointer">OK</button>';
d.querySelector('button').onclick=function(){try{localStorage.setItem('sv_cookie','1')}catch(e){}d.remove()};
function put(){document.body.appendChild(d)}document.body?put():addEventListener('DOMContentLoaded',put)})();

;(function(){try{var k='sov_bookings',b=JSON.parse(localStorage.getItem(k)||'{}'),hit=0;Object.keys(b).forEach(function(r){((b[r]&&b[r].pax)||[]).forEach(function(p){['dob','nat','doc'].forEach(function(x){if(x in p){delete p[x];hit=1}})})});if(hit)localStorage.setItem(k,JSON.stringify(b))}catch(e){}})();
