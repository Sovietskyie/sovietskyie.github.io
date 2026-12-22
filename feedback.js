(function(){
const f=document.getElementById('fb'),note=document.getElementById('fbnote'),b=f.querySelector('button');
f.onsubmit=async e=>{e.preventDefault();note.className='note err';const m=f.msg.value.trim();
 if(m.length<10){note.textContent='Please write at least 10 characters.';return}
 if(f.email.value&&!f.email.validity.valid){note.textContent='Please check your email address.';return}
 b.disabled=true;note.textContent='';
 try{const r=await fetch('https://hwfyvogqlvdmortlvfas.supabase.co/rest/v1/rpc/send_feedback',{method:'POST',headers:{apikey:'sb_publishable_obDDmHoeywMkwR-VHK-TqA_leTI-_jg','Content-Type':'application/json'},body:JSON.stringify({p_topic:f.topic.value,p_rating:+f.rating.value||null,p_name:f.who.value.trim(),p_email:f.email.value.trim(),p_message:m})});
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||'')}
  f.reset();note.className='note ok';note.textContent='Thank you. Your feedback has been sent.'}
 catch(x){note.textContent=/too many/i.test(x.message)?'Too many messages just now. Please try again later.':'We could not send your feedback. Please try again.'}
 b.disabled=false};
})();