function hcHash(s){const K=hcHash.K||(hcHash.K=(()=>{const k=[];for(let n=2;k.length<64;n++){let p=1;for(let d=2;d*d<=n;d++)if(n%d===0){p=0;break}if(p){const c=Math.cbrt(n);k.push((c-Math.floor(c))*4294967296|0)}}return k})()),w=new Int32Array(64),l=s.length;
 for(let i=0;i<l;i++)w[i>>2]|=s.charCodeAt(i)<<(24-i%4*8);w[l>>2]|=128<<(24-l%4*8);w[15]=l*8;
 let a=1779033703,b=-1150833019,c=1013904242,d=-1521486534,e=1359893119,f=-1694144372,g=528734635,h=1541459225;const r=(x,n)=>x>>>n|x<<(32-n);
 for(let i=0;i<64;i++){if(i>15){const x=w[i-15],y=w[i-2];w[i]=w[i-16]+(r(x,7)^r(x,18)^x>>>3)+w[i-7]+(r(y,17)^r(y,19)^y>>>10)|0}
  const t=h+(r(e,6)^r(e,11)^r(e,25))+(e&f^~e&g)+K[i]+w[i]|0,u=(r(a,2)^r(a,13)^r(a,22))+(a&b^a&c^b&c)|0;h=g;g=f;f=e;e=d+t|0;d=c;c=b;b=a;a=t+u|0}
 return a+1779033703>>>0}
async function hcWork(id,bits){for(let n=0;;){for(const end=n+4000;n<end;n++)if(hcHash(id+':'+n)>>>(32-bits)===0)return String(n);await new Promise(r=>setTimeout(r))}}
function humanCheck(box){
 const u='https://hwfyvogqlvdmortlvfas.supabase.co/rest/v1/rpc/',k='sb_publishable_obDDmHoeywMkwR-VHK-TqA_leTI-_jg';let id=null,kind='image',work=null,born=0,timer=0;const LIFE=9*6e4;
 // accept digits typed on any keyboard; for a sum, "7+4=11" counts as 11
 const digits=s=>{const n=(s.normalize('NFKC').replace(/[\u0660-\u0669\u06F0-\u06F9]/g,c=>c.charCodeAt(0)&15).match(/\d+/g)||[]);return kind==='sum'?n.pop()||'':n.join('')};
 const rpc=(n,b)=>fetch(u+n,{method:'POST',headers:{apikey:k,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.ok?r.json():Promise.reject(new Error(n)));
 async function load(msg){id=null;box.innerHTML='<p role="status">Loading the human check…</p>';
  let j;try{j=await rpc('new_check',{p_kind:kind})}catch(e){box.innerHTML='<p role="alert">We could not load the human check.</p><button type="button" class="hcb">Try again</button>';box.querySelector('button').onclick=()=>load();return}
  id=j.id;born=Date.now();clearTimeout(timer);timer=setTimeout(()=>{const i=box.querySelector('#hcin');if(i&&!i.value&&document.activeElement!==i)load()},LIFE);work=j.bits?hcWork(j.id,+j.bits):null;const q=kind==='image'?'Type the 5 digits in the picture':'What is '+(+j.a)+' + '+(+j.b)+'?';
  box.innerHTML='<label for="hcin">'+q+'</label>'+(kind==='image'?'<div class="hcpic" role="img" aria-label="Picture with five digits">'+j.svg+'</div>':'')+'<input id="hcin" inputmode="numeric" autocomplete="off" maxlength="8" aria-describedby="hcmsg"><div class="hcrow"><button type="button" class="hcb" data-a="new"></button><button type="button" class="hcb" data-a="swap"></button></div><p id="hcmsg" role="alert"></p>';
  box.querySelector('[data-a=new]').textContent=kind==='image'?'New picture':'New question';
  box.querySelector('[data-a=swap]').textContent=kind==='image'?'Cannot see it? Answer a sum instead':'Use a picture instead';
  box.querySelector('[data-a=new]').onclick=()=>load();box.querySelector('[data-a=swap]').onclick=()=>{kind=kind==='image'?'sum':'image';load()};
  if(msg)box.querySelector('#hcmsg').textContent=msg}
 load();
 return{reload:()=>load(),async verify(){const i=box.querySelector('#hcin'),m=box.querySelector('#hcmsg');if(!id||!i)return null;
  if(!i.value.trim()){m.textContent='Please complete the human check.';i.focus();return null}
  if(Date.now()-born>LIFE){await load('That check ran out of time. Here is a new one.');const n=box.querySelector('#hcin');if(n)n.focus();return null}
  const cur=id,ans=digits(i.value);let ok=false;try{ok=await rpc('solve_check',work?{p_id:cur,p_answer:ans,p_work:await work}:{p_id:cur,p_answer:ans})}catch(e){m.textContent='We could not load the human check.';return null}
  if(ok!==true){await load('That was not right. Here is a new one.');const n=box.querySelector('#hcin');if(n)n.focus();return null}
  return cur}}}
(function(){
const f=document.getElementById('fb'),note=document.getElementById('fbnote'),b=f.querySelector('button.filled'),hc=humanCheck(f.querySelector('.hc'));
f.onsubmit=async e=>{e.preventDefault();note.className='note err';const m=f.msg.value.trim();
 if(m.length<10){note.textContent='Please write at least 10 characters.';return}
 if(f.email.value&&!f.email.validity.valid){note.textContent='Please check your email address.';return}
 b.disabled=true;note.textContent='';
 const check=await hc.verify();if(!check){b.disabled=false;return}
 try{const r=await fetch('https://hwfyvogqlvdmortlvfas.supabase.co/rest/v1/rpc/send_feedback',{method:'POST',headers:{apikey:'sb_publishable_obDDmHoeywMkwR-VHK-TqA_leTI-_jg','Content-Type':'application/json'},body:JSON.stringify({p_topic:f.topic.value,p_rating:+f.rating.value||null,p_name:f.who.value.trim(),p_email:f.email.value.trim(),p_message:m,p_check:check})});
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||'')}
  f.reset();note.className='note ok';note.textContent='Thank you. Your feedback has been sent.'}
 catch(x){note.textContent=/too many/i.test(x.message)?'Too many messages just now. Please try again later.':'We could not send your feedback. Please try again.'}
 hc.reload();b.disabled=false};
})();