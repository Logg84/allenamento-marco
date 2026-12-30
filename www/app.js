'use strict';
const LS_D='scheda.marco.days.v3',LS_L='scheda.marco.logs.v1',LS_S='scheda.marco.set.v1';
const $=s=>document.querySelector(s);
const clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=d=>{const p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())};
const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const rd=(k,f)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}};
function storageOK(){try{localStorage.setItem('__p','1');localStorage.removeItem('__p');return true}catch(e){return false}}
function savedTick(){let el=$('#saveDot');if(!el){el=document.createElement('span');el.id='saveDot';
 el.style.cssText='color:var(--acc);font-size:10px;margin-left:6px;font-weight:400';
 const h=document.querySelector('.h1');h&&h.appendChild(el)}
 el.textContent='✓ '+new Date().toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'})}
const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));savedTick()}catch(e){toast('Salvataggio fallito: memoria non disponibile')}};

const EXERCISE_ART={"e11":"e11","e12":"e12","e13":"e13","e14":"e14","e15":"e15","e21":"e21","e22":"e22","e23":"e23","e24":"e24","e25":"e25","e31":"e31","e32":"e32","e37":"e37","e33":"e33","e34":"e34","e35":"e35","e36":"e36","e41":"e41","e42":"e42","e43":"e43","e44":"e44","e45":"e45","e46":"e46"};
function exerciseArt(e){return EXERCISE_ART[e.id]||'e12'}

const DEFAULT_DAYS=[
 {id:'g1',name:'G1 · Spinta: petto, spalle e tricipiti (60\')',ex:[
  {id:'e11',n:'Panca inclinata con manubri',s:4,r:'6-8',rest:120,note:'RIR 1-2. Scapole stabili, piedi saldi; discesa controllata fino a ROM confortevole.'},
  {id:'e12',n:'Chest press convergente',s:3,r:'8-10',rest:90,note:'8-10 ripetizioni, senza rimbalzo; fermati con 1-2 ripetizioni in riserva.'},
  {id:'e13',n:'Alzate laterali ai cavi',s:4,r:'12-15',rest:60,note:'Guida il movimento con i gomiti; fermati circa all'altezza delle spalle, senza slancio.'},
  {id:'e14',n:'Pushdown cavo con barra',s:3,r:'10-12',rest:60,note:'Gomiti vicini al busto; estendi senza muovere le spalle.'},
  {id:'e15',n:'Cardio · Camminata in pendenza',s:1,r:'12 min',rest:60,note:'Tapis roulant pend. 6-10% vel. 4.5-5 km/h o cyclette'}]},
 {id:'g2',name:'G2 · Trazione: schiena e bicipiti (60\')',ex:[
  {id:'e21',n:'Lat machine presa neutra',s:4,r:'6-8',rest:120,note:'Tira i gomiti verso il basso; evita di oscillare e non trasformarla in un rematore.'},
  {id:'e22',n:'Rematore con petto supportato',s:3,r:'8-10',rest:90,note:'Tira verso il fianco, pausa breve; ritorno controllato in 2-3 secondi.'},
  {id:'e23',n:'Reverse pec deck',s:4,r:'15-20',rest:60,note:'Apri le braccia senza inarcare la schiena; carico leggero e controllo.'},
  {id:'e24',n:'Curl manubri su panca inclinata',s:3,r:'8-12',rest:60,note:'Braccia ferme, estendi bene in basso senza forzare il gomito.'},
  {id:'e25',n:'Cardio · Camminata in pendenza',s:1,r:'12 min',rest:60,note:'Ritmo costante moderato (LISS)'}]},
 {id:'g3',name:'G3 · Gambe e core (60\')',ex:[
  {id:'e31',n:'Hack squat',s:4,r:'6-8',rest:120,note:'Scendi fin dove mantieni bacino e schiena aderenti allo schienale.'},
  {id:'e37',n:'Stacco rumeno con manubri',s:3,r:'10-12',rest:90,note:'Spingi indietro il bacino, ginocchia morbide; manubri vicini alle gambe e schiena neutra. Fermati quando senti allungare i femorali.'},
  {id:'e33',n:'Leg curl seduto',s:3,r:'10-12',rest:75,note:'Bacino fermo; fletti le ginocchia senza slancio e controlla il ritorno.'},
  {id:'e34',n:'Calf machine in piedi',s:3,r:'12-15',rest:60,note:'ROM completo e controllato; breve pausa in allungamento e in contrazione.'},
  {id:'e35',n:'Crunch al cavo alto',s:3,r:'12-15',rest:45,note:'Avvicina coste e bacino; non tirare con le braccia.'},
  {id:'e36',n:'Cardio · Cyclette defaticante',s:1,r:'10 min',rest:60,note:'Ritmo leggero per sciogliere le gambe'}]},
 {id:'g4',name:'G4 · Parte superiore B + richiamo quadricipiti (60\')',ex:[
  {id:'e41',n:'Shoulder press machine',s:4,r:'6-8',rest:120,note:'Schiena appoggiata, addome attivo; non inarcare per superare il punto difficile.'},
  {id:'e42',n:'Pullover ai cavi a braccia tese',s:4,r:'12-15',rest:60,note:'Gomiti leggermente flessi e fermi; porta le mani verso le cosce senza oscillare con il busto.'},
  {id:'e43',n:'Panca piana con manubri',s:3,r:'8-10',rest:90,note:'Seconda esposizione del petto: scapole stabili e traiettoria controllata.'},
  {id:'e44',n:'Face pull ai cavi con corda',s:3,r:'15',rest:45,note:'Tira la corda verso fronte/occhi, gomiti aperti; termina con rotazione esterna senza inarcare.'},
  {id:'e45',n:'Superset: curl martello + estensioni tricipiti sopra la testa al cavo',s:3,r:'10-12',rest:60,note:'Alterna i due esercizi senza slancio; nell'estensione mantieni i gomiti orientati in avanti.'},
  {id:'e46',n:'Leg extension',s:3,r:'12-15',rest:60,note:'Schiena appoggiata; estendi le ginocchia senza slancio e controlla la discesa. Non forzare l’estensione se dà fastidio.'}]}
];

let days=rd(LS_D,null)||clone(DEFAULT_DAYS);
let logs=rd(LS_L,{});
let set=rd(LS_S,{auto:false});
let st={date:iso(new Date()),d:0,edit:false,ko:!storageOK()};

const lgRead=(dy,ex)=>(((logs[st.date]||{})[dy]||{})[ex])||[];
function lgW(dy,ex,n){logs[st.date]=logs[st.date]||{};logs[st.date][dy]=logs[st.date][dy]||{};
 const a=logs[st.date][dy][ex]=logs[st.date][dy][ex]||[];while(a.length<n)a.push({load:'',reps:''});a.length=n;return a}
function lastLoad(dy,ex,k){const ds=Object.keys(logs).sort().reverse();
 for(const dte of ds){if(dte===st.date)continue;const v=((logs[dte][dy]||{})[ex]||[])[k];if(v&&v.load)return v.load}return ''}

function tabs(){$('#dayTabs').innerHTML=days.map((d,i)=>
 `<button class="tab${i===st.d?' active':''}" data-act="day" data-i="${i}">${esc(d.name)}</button>`).join('')}

function list(){
 const d=days[st.d];let h='';
 if(st.ko)h+=`<div class="card" style="border-color:#7a2e2e"><div class="note" style="color:#ff9a8b;font-style:normal">⚠ Memoria non disponibile: i dati andranno persi alla chiusura. Cause tipiche: tab privata, apertura da file://, o Chrome impostato per cancellare i dati alla chiusura. I recuperi modificati NON resteranno.</div></div>`;
 if(!st.edit)h+=`<button class="add" data-act="copylast">⧉ Recupera carichi ultima sessione</button>`;
 if(st.edit)h+=`<div class="card"><div class="edRow"><label class="grow">Nome giorno<input class="wide" data-act="dayname" value="${esc(d.name)}"></label></div></div>`;
 d.ex.forEach((e,i)=>{
  const raw=lgRead(d.id,e.id);
  h+=`<section class="card">`;
  if(st.edit){
   h+=`<div class="edRow"><label class="grow">Esercizio<input class="wide" data-act="en" data-i="${i}" value="${esc(e.n)}"></label></div>
   <div class="edRow">
    <label>Serie<input type="number" min="1" max="12" data-act="es" data-i="${i}" value="${e.s}"></label>
    <label>Ripet.<input data-act="er" data-i="${i}" value="${esc(e.r)}"></label>
    <label>Rec (sec)<input type="number" min="10" step="5" data-act="et" data-i="${i}" value="${e.rest}"></label>
    <label><span>&nbsp;</span><button class="del" data-act="del" data-i="${i}">Elimina</button></label>
   </div>
   <div class="edRow"><label class="grow">Note / Piano B<input class="wide" data-act="enote" data-i="${i}" value="${esc(e.note||'')}"></label></div>`;
  }else{
   h+=`<div class="cardTop"><div class="exercise-info"><button class="exercise-thumb" data-act="img" data-i="${i}" aria-label="Apri illustrazione di ${esc(e.n)}"><svg viewBox="0 0 300 310" role="img"><use href="./exercises.svg#${exerciseArt(e)}"></use></svg></button><div class="exercise-copy"><div class="name">${esc(e.n)}</div>
   <div class="scheme">${e.s} × ${esc(e.r)} · rec ${fmt(e.rest)}</div>
   ${e.note?`<div class="note">${esc(e.note)}</div>`:''}</div></div>
   <button class="rest" data-act="rest" data-i="${i}">⏱ ${fmt(e.rest)}</button></div>`;
  }
  h+=`<div>`;
  for(let k=0;k<e.s;k++){const v=raw[k]||{load:'',reps:''};const ph=lastLoad(d.id,e.id,k);
   h+=`<div class="setRow"><span class="lbl">S${k+1}</span>
   <input type="number" inputmode="decimal" step="0.5" placeholder="${ph?esc(ph):'kg'}" class="${v.load?'filled':''}" data-act="load" data-i="${i}" data-k="${k}" value="${v.load}">
   <span class="u">kg ×</span>
   <input type="number" inputmode="numeric" placeholder="rip" class="${v.reps?'filled':''}" data-act="reps" data-i="${i}" data-k="${k}" value="${v.reps}">
   <span class="u">rip</span></div>`}
  h+=`</div></section>`;
 });
 if(st.edit)h+=`<button class="add" data-act="add">+ Aggiungi esercizio</button>
 <button class="add warn" data-act="reset">↺ Ripristina scheda originale</button>`;
 $('#list').innerHTML=h;
}

/* ---- eventi ---- */
document.addEventListener('input',ev=>{
 const t=ev.target,a=t.dataset.act;if(!a)return;const d=days[st.d];
 if(a==='load'||a==='reps'){const e=d.ex[+t.dataset.i];lgW(d.id,e.id,e.s)[+t.dataset.k][a]=t.value;
  t.classList.toggle('filled',!!t.value);wr(LS_L,logs)}
 else if(a==='en'){d.ex[+t.dataset.i].n=t.value;wr(LS_D,days)}
 else if(a==='er'){d.ex[+t.dataset.i].r=t.value;wr(LS_D,days)}
 else if(a==='enote'){d.ex[+t.dataset.i].note=t.value;wr(LS_D,days)}
 else if(a==='es'){d.ex[+t.dataset.i].s=Math.max(1,Math.min(12,parseInt(t.value)||1));wr(LS_D,days)}
 else if(a==='et'){d.ex[+t.dataset.i].rest=Math.max(10,parseInt(t.value)||60);wr(LS_D,days)}
 else if(a==='dayname'){d.name=t.value;wr(LS_D,days);tabs()}
 else if(a==='date'){st.date=t.value||iso(new Date());list()}
});
document.addEventListener('change',ev=>{
 const t=ev.target,a=t.dataset.act;if(!a)return;
 if(a==='es')list();
 if(a==='reps'&&t.value&&set.auto){const e=days[st.d].ex[+t.dataset.i];startT(e.rest,e.n)}
});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-act]');if(!b)return;
 const a=b.dataset.act,d=days[st.d];
 if(a==='day'){st.d=+b.dataset.i;tabs();list()}
 else if(a==='rest'){const e=d.ex[+b.dataset.i];startT(e.rest,e.n)}
 else if(a==='img'){const e=d.ex[+b.dataset.i];openOv(`<div class="sheet"><div class="sheetHead"><b>${esc(e.n)}</b><button class="ghost" data-act="closeOv">Chiudi</button></div><svg class="exercise-large" viewBox="0 0 300 310"><use href="./exercises.svg#${exerciseArt(e)}"></use></svg><p class="note">Illustrazione tecnica dimostrativa. Mantieni il controllo del movimento e segui le indicazioni del tuo programma.</p></div>`)}
 else if(a==='edit'){st.edit=!st.edit;b.classList.toggle('on',st.edit);b.textContent=st.edit?'✔ Fine modifica':'✎ Modifica';list()}
 else if(a==='add'){d.ex.push({id:'x'+Date.now(),n:'Nuovo esercizio',s:3,r:'10-12',rest:90,note:''});wr(LS_D,days);list()}
 else if(a==='del'){const i=+b.dataset.i;if(confirm('Eliminare "'+d.ex[i].n+'"?')){const id=d.ex[i].id;d.ex.splice(i,1);
  if(logs[st.date]&&logs[st.date][d.id])delete logs[st.date][d.id][id];wr(LS_D,days);wr(LS_L,logs);list()}}
 else if(a==='reset'){if(confirm('Ripristinare la scheda originale? I log restano.')){days=clone(DEFAULT_DAYS);wr(LS_D,days);st.d=0;tabs();list()}}
 else if(a==='copylast'){let n=0;d.ex.forEach(e=>{const arr=lgW(d.id,e.id,e.s);
  for(let k=0;k<e.s;k++){if(!arr[k].load){const v=lastLoad(d.id,e.id,k);if(v){arr[k].load=v;n++}}}});
  wr(LS_L,logs);list();toast(n?n+' carichi recuperati':'Nessun carico precedente trovato')}
 else if(a==='today'){st.date=iso(new Date());$('#dateInput').value=st.date;list()}
 else if(a==='hist')hist();
 else if(a==='histdate'){st.date=b.dataset.v;$('#dateInput').value=st.date;closeOv();list()}
 else if(a==='closeOv')closeOv();
 else if(a==='exp')exp();
 else if(a==='imp')$('#impFile').click();
 else if(a==='auto'){set.auto=!set.auto;wr(LS_S,set);b.classList.toggle('on',set.auto);toast(set.auto?'Timer automatico ON':'Timer automatico OFF')}
 else if(a==='t30'&&tmr){tmr.end+=30000;tickT()}
 else if(a==='tstop')stopT();
});

/* ---- timer ---- */
let tmr=null,tInt=null,audio=null;
function startT(sec,label){clearInterval(tInt);tmr={end:Date.now()+sec*1000,label:label||''};
 const el=$('#timer');el.classList.remove('hidden','done','warn');$('#tLab').textContent=tmr.label;tickT();tInt=setInterval(tickT,200)}
function tickT(){if(!tmr)return;const left=tmr.end-Date.now(),el=$('#timer');
 if(left<=0){el.classList.add('done');$('#tT').textContent='0:00';doneT();return}
 $('#tT').textContent=fmt(Math.ceil(left/1000));el.classList.toggle('warn',left<=10000)}
function doneT(){clearInterval(tInt);tInt=null;if(navigator.vibrate)navigator.vibrate([250,120,250,120,600]);beep();
 setTimeout(()=>{if(!tInt)stopT()},6000)}
function stopT(){clearInterval(tInt);tInt=null;tmr=null;const el=$('#timer');el.classList.add('hidden');el.classList.remove('done','warn')}
function beep(){try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();
 const o=audio.createOscillator(),g=audio.createGain();o.type='square';g.gain.value=.15;
 o.connect(g);g.connect(audio.destination);o.frequency.setValueAtTime(880,audio.currentTime);
 o.frequency.setValueAtTime(1180,audio.currentTime+.18);o.start();o.stop(audio.currentTime+.4)}catch(e){}}

/* ---- storico / backup ---- */
function hist(){const ds=Object.keys(logs).sort().reverse();
 const rows=ds.map(d=>{let sets=0;const dn=new Set();
  for(const dy in logs[d])for(const ex in logs[d][dy]){(logs[d][dy][ex]||[]).forEach(v=>{if(v.load||v.reps){sets++;dn.add(dy)}})}
  return sets?`<button class="histRow" data-act="histdate" data-v="${d}"><b>${d}</b><span>${dn.size} gg · ${sets} serie</span></button>`:''}).join('');
 openOv(`<div class="sheetHead"><b>Storico allenamenti</b><button class="ghost" data-act="closeOv">Chiudi</button></div>${rows||'<p class="note">Nessun dato registrato.</p>'}`)}
function openOv(html){let o=$('#ov');if(!o){o=document.createElement('div');o.id='ov';o.className='overlay';document.body.appendChild(o)}
 o.innerHTML=html;o.classList.remove('hidden')}
function closeOv(){const o=$('#ov');if(o)o.classList.add('hidden')}
function exp(){const blob=new Blob([JSON.stringify({app:'scheda-marco',v:1,exported:new Date().toISOString(),days,logs,settings:set},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='scheda-backup-'+iso(new Date())+'.json';
 document.body.appendChild(a);a.click();a.remove();toast('Backup scaricato')}
$('#impFile').addEventListener('change',ev=>{const f=ev.target.files[0];if(!f)return;const r=new FileReader();
 r.onload=()=>{try{const j=JSON.parse(r.result);if(!j.days||!j.logs)throw new Error('formato non valido');
  if(confirm('Sostituire i dati attuali con il backup?')){days=j.days;logs=j.logs;set=j.settings||set;
  wr(LS_D,days);wr(LS_L,logs);wr(LS_S,set);st.d=0;tabs();list();toast('Backup ripristinato')}}catch(e){alert('File non valido: '+e.message)}};
 r.readAsText(f);ev.target.value=''});

let toastT=null;
function toast(m){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';document.body.appendChild(el)}
 el.textContent=m;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),2200)}

/* ---- avvio ---- */
$('#dateInput').value=st.date;
if(set.auto)$('#autoTgl').classList.add('on');
tabs();list();
if(st.ko)toast('⚠ Memoria non disponibile');
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});