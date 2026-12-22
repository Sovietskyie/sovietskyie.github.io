function humanCheck(box){
 const u='https://hwfyvogqlvdmortlvfas.supabase.co/rest/v1/rpc/',k='sb_publishable_obDDmHoeywMkwR-VHK-TqA_leTI-_jg';let id=null,kind='image';
 const rpc=(n,b)=>fetch(u+n,{method:'POST',headers:{apikey:k,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(r=>r.ok?r.json():Promise.reject(new Error(n)));
 async function load(msg){id=null;box.innerHTML='<p role="status">Loading the human check…</p>';
  let j;try{j=await rpc('new_check',{p_kind:kind})}catch(e){box.innerHTML='<p role="alert">We could not load the human check.</p><button type="button" class="hcb">Try again</button>';box.querySelector('button').onclick=()=>load();return}
  id=j.id;const q=kind==='image'?'Type the 5 digits in the picture':'What is '+(+j.a)+' + '+(+j.b)+'?';
  box.innerHTML='<label for="hcin">'+q+'</label>'+(kind==='image'?'<div class="hcpic" role="img" aria-label="Picture with five digits">'+j.svg+'</div>':'')+'<input id="hcin" inputmode="numeric" autocomplete="off" maxlength="8" aria-describedby="hcmsg"><div class="hcrow"><button type="button" class="hcb" data-a="new"></button><button type="button" class="hcb" data-a="swap"></button></div><p id="hcmsg" role="alert"></p>';
  box.querySelector('[data-a=new]').textContent=kind==='image'?'New picture':'New question';
  box.querySelector('[data-a=swap]').textContent=kind==='image'?'Cannot see it? Answer a sum instead':'Use a picture instead';
  box.querySelector('[data-a=new]').onclick=()=>load();box.querySelector('[data-a=swap]').onclick=()=>{kind=kind==='image'?'sum':'image';load()};
  if(msg)box.querySelector('#hcmsg').textContent=msg}
 load();
 return{reload:()=>load(),async verify(){const i=box.querySelector('#hcin'),m=box.querySelector('#hcmsg');if(!id||!i)return null;
  if(!i.value.trim()){m.textContent='Please complete the human check.';i.focus();return null}
  const cur=id;let ok=false;try{ok=await rpc('solve_check',{p_id:cur,p_answer:i.value})}catch(e){m.textContent='We could not load the human check.';return null}
  if(ok!==true){await load('That was not right. Here is a new one.');box.querySelector('#hcin').focus();return null}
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