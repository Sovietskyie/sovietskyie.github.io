// Bends what is behind the header, the home search and the chat button, like the rim of a lens.
// Only Chromium can run an SVG filter on a backdrop; every other browser keeps the plain blur from glass.css.
(function(){
if(!window.chrome||!window.ResizeObserver||matchMedia('(prefers-reduced-transparency:reduce)').matches||(navigator.connection&&navigator.connection.saveData))return;
var NS='http://www.w3.org/2000/svg',XL='http://www.w3.org/1999/xlink',svg=document.createElementNS(NS,'svg'),n=0;
svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.cssText='position:absolute';document.body.appendChild(svg);
function add(p,name,a){var e=document.createElementNS(NS,name);for(var k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e}
function map(w,h,r){var b=Math.min(20,h*.28);
return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="'+NS+'" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="'+w+'" height="'+h+'" fill="#000"/><rect width="'+w+'" height="'+h+'" fill="url(#x)"/><rect width="'+w+'" height="'+h+'" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="'+b/2+'" y="'+b/2+'" width="'+(w-b)+'" height="'+(h-b)+'" rx="'+Math.max(0,r-b/2)+'" fill="rgb(128,0,128)" style="filter:blur('+b/2+'px)"/></svg>')}
function lens(el,bend,soft){if(!el)return;var id='lens-'+n++,f=add(svg,'filter',{id:id,x:0,y:0,width:'100%',height:'100%','color-interpolation-filters':'sRGB'});
var im=add(f,'feImage',{x:0,y:0,result:'m',preserveAspectRatio:'none'});add(f,'feDisplacementMap',{in:'SourceGraphic',in2:'m',scale:bend,xChannelSelector:'R',yChannelSelector:'B'});
var last='';new ResizeObserver(function(){var w=el.offsetWidth,h=el.offsetHeight;if(!w||last===w+'x'+h)return;last=w+'x'+h;
var u=map(w,h,parseFloat(getComputedStyle(el).borderTopLeftRadius)||0);im.setAttribute('width',w);im.setAttribute('height',h);im.setAttribute('href',u);im.setAttributeNS(XL,'href',u);
el.style.setProperty('--lens','url(#'+id+')');el.style.setProperty('--soft',soft)}).observe(el)}
lens(document.querySelector('header.bar'),130,'2.5px');
lens(document.querySelector('.home form.search'),150,'4px');
})();
