// four destinations a day from each pool; day 0 is 23 December 2026, Moscow time
(function(){var d=Math.floor((Date.now()+3*36e5)/864e5)-Math.floor(Date.UTC(2026,11,23)/864e5);
document.querySelectorAll('.dest.rot').forEach(function(box){var p=JSON.parse(box.dataset.pool),n=p.length,s=((d*4)%n+n)%n;if(!s)return;
var h='';for(var i=0;i<4;i++)h+=p[(s+i)%n];box.innerHTML=h})})();
