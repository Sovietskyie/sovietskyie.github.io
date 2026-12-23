(function(){var box=document.querySelector('.chaps');if(!box)return;var ch=[].slice.call(box.querySelectorAll('.chap')),tr=document.querySelector('.trail'),bar=tr.querySelector('i'),pl=tr.querySelector('svg');
var nd=document.getElementById('nd');function iso(n){var d=new Date(Date.now()+n*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}if(nd){nd.min=iso(0);nd.value=iso(7)}
var nf=document.getElementById('nf'),nt=document.getElementById('nt');function differ(a,b){if(a.value===b.value){for(var i=0;i<b.options.length;i++)if(b.options[i].value!==a.value){b.selectedIndex=i;break}}}if(nf){nf.onchange=function(){differ(nf,nt)};nt.onchange=function(){differ(nt,nf)}}
document.body.classList.add('js-chaps');var tick=false;
function run(){tick=false;var r=box.getBoundingClientRect(),h=innerHeight,p=Math.min(1,Math.max(0,(72-r.top)/Math.max(1,r.height-(h-72))));
 tr.classList.toggle('show',r.top<h*0.35&&r.bottom>h*0.65);bar.style.height=p*100+'%';pl.style.top=p*100+'%';
 ch.forEach(function(c,i){var t=c.getBoundingClientRect().top,next=ch[i+1],covered=next&&next.getBoundingClientRect().top<h*0.45;c.classList.toggle('on',t<h*0.55&&!covered&&r.bottom>h*0.3)})}
function on(){if(!tick){tick=true;requestAnimationFrame(run)}}addEventListener('scroll',on,{passive:true});addEventListener('resize',on);run()})();