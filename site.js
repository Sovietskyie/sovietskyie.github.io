var b=document.getElementById('menu');b.onclick=function(){b.setAttribute('aria-expanded',document.body.classList.toggle('open'))};
addEventListener('keydown',function(e){if(e.key==='Escape'){document.body.classList.remove('open');b.setAttribute('aria-expanded',false)}});
try{var ss=JSON.parse(localStorage.getItem('sb-abawrmkmrtztulzgamab-auth-token'));if(ss&&ss.access_token)document.querySelector('.signin').textContent='My account'}catch(e){}
var dr=document.querySelector('.drop');if(dr){addEventListener('keydown',function(e){if(e.key==='Escape')dr.classList.add('shut')});dr.addEventListener('mouseleave',function(){dr.classList.remove('shut')});dr.addEventListener('focusout',function(e){if(!dr.contains(e.relatedTarget))dr.classList.remove('shut')})}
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

(function(){var h=location.hash;if(/(type=recovery|error_code=)/.test(h)&&location.pathname.indexOf('/red-star-loyalty-programme/my-account/')<0)location.replace('/red-star-loyalty-programme/my-account/'+h)})();

(function(){var lang=null;try{lang=localStorage.getItem('sv_lang')}catch(e){}
function set(v){try{localStorage.setItem('sv_lang',v)}catch(e){return}if(v==='ru'||lang==='ru')location.reload()}
var b=document.querySelector('.lang');if(b){b.textContent=lang==='ru'?'EN':'RU';b.setAttribute('lang',lang==='ru'?'en':'ru');b.onclick=function(){set(lang==='ru'?'en':'ru')}}
var g=document.querySelectorAll('.chips button');g.forEach(function(c){c.onclick=function(){g.forEach(function(x){x.setAttribute('aria-pressed',x===c)});document.querySelectorAll('.hgroup').forEach(function(h){h.hidden=h.dataset.c!==c.dataset.c})}});
if(lang||!window.HTMLDialogElement)return;var d=document.createElement('dialog');d.className='ask';d.setAttribute('aria-labelledby','askh');
d.innerHTML='<h2 id="askh" lang="ru">Перейти на русский?</h2><p>Would you like to read this site in Russian?</p><button type="button" class="btn filled" value="ru" lang="ru">Да, на русском</button><button type="button" class="btn" value="en">No, stay in English</button>';
document.body.appendChild(d);d.querySelectorAll('button').forEach(function(x){x.onclick=function(){d.close();set(x.value);if(x.value==='en')lang='en'}});d.addEventListener('cancel',function(){set('en');lang='en'});d.showModal()})();
