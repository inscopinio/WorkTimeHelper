const $=i=>document.getElementById(i);let S={w:{},e:[],t:{},tage:{},start:0};
try{const alt=JSON.parse(localStorage.zf||'{}');S={...S,e:alt.e||[],...JSON.parse(localStorage.zf2||'{}')}}catch(e){}
const save=()=>{try{localStorage.zf2=JSON.stringify(S)}catch(e){alert('Speichern nicht möglich')}};
const p=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`,uz=d=>p(d.getHours())+':'+p(d.getMinutes());
const dauer=(a,b)=>{const m=x=>{const[h,i]=x.split(':');return h*60+ +i};return (m(b)-m(a)+1440)%1440};
let sel=iso(new Date()),mon=new Date();
function kombi(ziel,mod,gesperrt){const f=mod=='Gemütlich'?1.3:1,max=Math.max(1,Math.ceil(ziel/(mod=='Gemütlich'?55:35)));
 const M=new Date(sel+'T12:00').getMonth()+1;let pool=[...A.filter(x=>!x.mo),...S.e.map(x=>({k:'E',m:x.m,t:x.t}))].filter(x=>!gesperrt.has(x.t)),r=[],sum=0;
 while(pool.length&&r.length<max&&sum<ziel-7){const g=pool.map(x=>{let w=(S.w[x.t]||1);if(mod=='Abwechslungsreich'&&r.some(y=>y.k==x.k))w*=.1;if(x.m*f>ziel-sum+15)w*=.1;return w});
  let z=Math.random()*g.reduce((a,b)=>a+b,0),i=0;while((z-=g[i])>0)i++;const x=pool.splice(i,1)[0];r.push({...x,z:0});sum+=x.m*f}
 let rest=ziel;r.forEach((x,i)=>{x.z=i==r.length-1?rest:Math.max(5,Math.round(x.m*f*ziel/sum/5)*5);rest-=x.z});
 return r.length&&r.every(x=>x.z>=5)?r:null}
function knopf(el,l,fn){const b=document.createElement('button');b.textContent=l;b.title=l;b.onclick=fn;el.append(b,' ')}
function vorschlag(fest){const v=$('von').value,b=$('bis').value,ziel=fest||(v&&b?dauer(v,b):0),out=$('out');out.textContent='';if(!(ziel>=10)){out.textContent='Bitte Von und Bis eingeben (mindestens 10 Minuten).';return}
 const used=new Set();for(const n of'ABC'){const r=kombi(ziel,$('mod').value,used)||kombi(ziel,$('mod').value,new Set());if(!r)break;r.forEach(x=>used.add(x.t));
  const s=document.createElement('section'),ul=document.createElement('ul');s.className='v'+n;s.innerHTML=`<b>Vorschlag ${n}</b> <small>Zeiten geschätzt</small>`;s.append(ul);
  r.forEach(x=>{const li=document.createElement('li');li.className='k'+x.k;const sp=document.createElement('span');sp.textContent=x.t;sp.contentEditable=true;sp.oninput=()=>x.t=sp.textContent.trim();li.append(sp,` (ca. ${x.z} Min.)`);ul.append(li)});
  Array.from(ul.children||[]).forEach((li,i)=>{const x=r[i];knopf(li,'+ Nehmen',ev=>{ev.stopPropagation();if(!x.t)return;const alt=$('txt').value.trim();if(!alt)merk=0;merk+=x.z;$('txt').value=alt?alt+', '+x.t:x.t;S.w[x.t]=Math.min(3,(S.w[x.t]||1)*1.2);save();ges();ev.target.textContent='✓ Übernommen';ev.target.disabled=true})});
  knopf(s,'Übernehmen',()=>{r.forEach(x=>S.w[x.t]=Math.min(3,(S.w[x.t]||1)*1.2));save();merk=r.reduce((a,x)=>a+x.z,0);ges();$('txt').value=r.filter(x=>x.t).map(x=>x.t).join(', ');out.textContent='';$('txt').scrollIntoView?.({block:'center'})});
  knopf(s,'Ablehnen',()=>{r.forEach(x=>S.w[x.t]=Math.max(.2,(S.w[x.t]||1)*.7));save();s.remove()});out.append(s)}}
function tick(){const s=S.start?Math.floor((Date.now()-S.start)/1000):0;if(S.start)$('uhr').textContent=[s/3600,s/60%60,s%60].map(v=>p(Math.floor(v))).join(':');
 $('st').textContent=S.start?'Stopp':'Start';$('st').className='voll'+(S.start?' lauf':'')}
$('st').onclick=()=>{if(!S.start){S.start=Date.now();$('out').textContent=''}else{const x=new Date(S.start),y=new Date();S.start=0;sel=iso(x);mon=new Date(x);
  $('von').value=uz(x);$('bis').value=uz(y);kalender();vorschlag();$('out').scrollIntoView?.()}save();tick()};
let merk=0;const em=e=>e.von&&e.bis?dauer(e.von,e.bis):e.m;const std=m=>m<60?m+' Min.':m+' Min. ('+Math.floor(m/60)+' Std.'+(m%60?' '+m%60+' Min.':'')+')';
function ges(){const v=$('von').value,b=$('bis').value,m=v&&b?dauer(v,b):merk;$('ges').textContent=m?'Gesamtzeit: '+std(m)+(v&&b&&merk&&merk!=m?' · ausgewählt: '+merk+' Min.':''):''}
function saison(){const d=new Date(sel+'T12:00'),M=d.getMonth()+1,ul=$('sais');ul.textContent='';$('stit').textContent='Saisonal im '+d.toLocaleDateString('de-DE',{month:'long'});
 A.filter(x=>x.mo&&x.mo.includes(M)).forEach(x=>{const li=document.createElement('li');li.className='k'+x.k;li.textContent=`${x.t} (ca. ${x.m} Min.)`;
  knopf(li,'+ Nehmen',ev=>{const alt=$('txt').value.trim();if(!alt)merk=0;merk+=x.m;$('txt').value=alt?alt+', '+x.t:x.t;ges();ev.target.textContent='✓ Übernommen';ev.target.disabled=true});ul.append(li)})}
function kalender(){saison();const y=mon.getFullYear(),m=mon.getMonth();$('mon').textContent=mon.toLocaleDateString('de-DE',{month:'long',year:'numeric'});const g=$('grid');g.textContent='';
 'Mo Di Mi Do Fr Sa So'.split(' ').forEach(t=>g.append(Object.assign(document.createElement('small'),{textContent:t})));
 for(let i=(new Date(y,m,1).getDay()+6)%7;i>0;i--)g.append(document.createElement('span'));
 for(let d=1;d<=new Date(y,m+1,0).getDate();d++){const k=iso(new Date(y,m,d));knopf(g,d,()=>{sel=k;$('out').textContent='';kalender()});g.lastChild.remove();g.lastChild.className=(S.tage[k]?.length?'hat ':'')+(k==sel?'an':'')}
 $('tag').textContent=new Date(sel+'T12:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});const l=$('liste');l.textContent='';ges();
 const tg=(S.tage[sel]||[]).reduce((a,e)=>a+em(e),0);if(tg)l.append(Object.assign(document.createElement('b'),{textContent:'Tag gesamt: '+std(tg)}));
 (S.tage[sel]||[]).forEach((e,i)=>{const d=document.createElement('p');d.textContent=`${e.von&&e.bis?e.von+'–'+e.bis+' ('+em(e)+' Min.)':em(e)+' Min.'}: ${e.txt} `;
  const weg=()=>{S.tage[sel].splice(i,1);save();kalender()};knopf(d,'Bearbeiten',()=>{$('von').value=e.von;$('bis').value=e.bis;$('txt').value=e.txt;merk=em(e);weg()});knopf(d,'Löschen',weg);l.append(d)})}
$('go').onclick=()=>vorschlag();$('von').oninput=$('bis').oninput=ges;
[30,60,90,120].forEach(m=>knopf($('schnell'),m+' Min.',()=>{const v=$('von').value;if(v){const[h,i]=v.split(':'),t=(h*60+ +i+m)%1440;$('bis').value=p(Math.floor(t/60))+':'+p(t%60)}else $('bis').value='';vorschlag(m);ges()}));
$('vor').onclick=()=>{mon=new Date(mon.getFullYear(),mon.getMonth()-1,1);kalender()};$('nach').onclick=()=>{mon=new Date(mon.getFullYear(),mon.getMonth()+1,1);kalender()};
$('sp').onclick=()=>{const von=$('von').value,bis=$('bis').value,txt=$('txt').value.trim();const m=von&&bis?dauer(von,bis):merk;
 if(!m||!txt)return alert('Bitte Tätigkeiten ausfüllen und eine Dauer wählen.');
 (S.tage[sel]||=[]).push({von,bis,txt,m});S.tage[sel].sort((a,b)=>(a.von||'').localeCompare(b.von||''));save();$('von').value=$('bis').value=$('txt').value='';merk=0;kalender()};
$('csv').onclick=()=>{const pre=iso(mon).slice(0,7);let c='\ufeffDatum;Von;Bis;Minuten;Tätigkeiten\n',sum=0;
 Object.keys(S.tage).filter(k=>k.startsWith(pre)).sort().forEach(k=>S.tage[k].forEach(e=>{const d=em(e);sum+=d;c+=`${k.split('-').reverse().join('.')};${e.von};${e.bis};${d};"${e.txt.replace(/"/g,'""')}"\n`}));
 c+=`Summe;;;${sum};\n`;const f=new File([c],`Arbeitszeitliste_${pre}.csv`,{type:'text/csv'});
 if(navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click()}};
$('add').onclick=()=>{const t=$('neu').value.trim();if(!t)return;S.e.push({t,m:+$('nm').value||30});save();$('neu').value='';alert('Gespeichert')};
setInterval(tick,500);tick();kalender();navigator.serviceWorker?.register('sw.js');
