(()=>{
const $=s=>document.querySelector(s);
// CCTV clock
const ck=$('#clock');const tick=()=>{const d=new Date();ck.textContent=d.toLocaleDateString('ru-RU')+' '+d.toLocaleTimeString('ru-RU')};tick();setInterval(tick,1000);
// typed line
const ty=$('#typed'),txt=ty.dataset.t;let i=0;const step=()=>{ty.textContent=txt.slice(0,++i);if(i<txt.length)setTimeout(step,55+Math.random()*60)};setTimeout(step,500);
// flashlight
const dk=$('#dark'),tr=$('#torch');let auto=true,a=0;
const mv=(x,y)=>{const r=dk.getBoundingClientRect();tr.style.setProperty('--x',(x-r.left)+'px');tr.style.setProperty('--y',(y-r.top)+'px')};
dk.addEventListener('pointermove',e=>{auto=false;mv(e.clientX,e.clientY)});
dk.addEventListener('touchmove',e=>{auto=false;const t=e.touches[0];mv(t.clientX,t.clientY)},{passive:true});
(function wander(){if(auto){a+=.012;const r=dk.getBoundingClientRect();mv(r.left+r.width*(.5+.32*Math.sin(a)),r.top+r.height*(.45+.25*Math.sin(a*1.7)))}requestAnimationFrame(wander)})();
// booking
const P=4000,r=$('#r'),n=$('#n'),n2=$('#n2'),tot=$('#total'),t=$('#t'),d=$('#d'),go=$('#go');
for(let h=12;h<=26;h++){const o=document.createElement('option');o.textContent=String(h%24).padStart(2,'0')+':00';t.appendChild(o)}t.value='20:00';
const td=new Date();d.min=td.toISOString().slice(0,10);d.value=d.min;
const fmt=v=>v.toLocaleString('ru-RU').replace(/,/g,' ')+' ₸';
const upd=()=>{const v=+r.value;n.textContent=n2.textContent=v;tot.textContent=fmt(v*P);
 const dd=d.value?d.value.split('-').reverse().join('.'):'';
 go.href='https://wa.me/77070504057?text='+encodeURIComponent(`Здравствуйте! Хотим забронировать квест «Логово Бормана».\nИгроков: ${v}\nДата: ${dd}\nВремя: ${t.value}`)};
r.oninput=upd;d.onchange=upd;t.onchange=upd;
$('#minus').onclick=()=>{r.value=Math.max(4,+r.value-1);upd()};$('#plus').onclick=()=>{r.value=Math.min(20,+r.value+1);upd()};
upd();
})();
