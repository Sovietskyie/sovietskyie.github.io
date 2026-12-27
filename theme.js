// Light and dark mode. Runs in the head of every page and embedded tool, before anything is painted.
// Dark ("Night flight") is the default; the choice is kept in this browser as sv_theme.
(function(){
var h=document.documentElement,me=document.currentScript,meta=document.querySelector('meta[name=theme-color]');
function saved(){try{return localStorage.getItem('sv_theme')==='light'?'light':'dark'}catch(e){return h.dataset.theme||'dark'}}
function label(){var b=document.querySelector('button.theme');if(b)b.title=h.dataset.theme==='dark'?'Light mode':'Dark mode'}
function apply(t){h.dataset.theme=t;if(meta){meta.content=t==='dark'?'#12080B':'#5B0E16';h.style.background=t==='dark'?'#12080B':''}label()}
apply(saved());
var hero=me&&me.getAttribute('data-'+h.dataset.theme);
if(hero){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=hero;l.setAttribute('fetchpriority','high');document.head.appendChild(l)}
// other tabs and the tools inside a page hear about a change through storage
addEventListener('storage',function(e){if(e.key==='sv_theme'||e.key===null)apply(saved())});
addEventListener('pageshow',function(e){if(e.persisted)apply(saved())});
document.addEventListener('DOMContentLoaded',label);
document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('button.theme'))return;
var t=h.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('sv_theme',t)}catch(x){}apply(t)});
})();
