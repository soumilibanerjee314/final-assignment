/* ===== HOSSHI RAMEN — SITE SCRIPT ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const IMG=n=>`assets/images/${n}.jpg`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};

/* 1. Inject the illustrated bowl (one template, used in intro + hero) */
$$('[data-bowl]').forEach(el=>el.innerHTML=$('#bowlTpl').innerHTML);

/* 2. Intro: click the bowl to enter */
const intro=$('#intro');
function enterSite(){
  if(intro.classList.contains('leaving'))return;
  intro.classList.add('poked');                       // bowl bounce + noodles lift + steam
  setTimeout(()=>{intro.classList.add('leaving');document.body.classList.remove('locked');},reduce?0:650);
  setTimeout(()=>{intro.hidden=true;$('#home').classList.add('in');},reduce?50:1500);
  store.set('hosshi-intro','seen');
}
function showIntro(){intro.hidden=false;intro.className='intro';document.body.classList.add('locked');scrollTo(0,0);$('#bowlBtn').focus({preventScroll:true});}
if(store.get('hosshi-intro')){intro.hidden=true;$('#home').classList.add('in');}else document.body.classList.add('locked');
$('#bowlBtn').addEventListener('click',enterSite);
$('#skipIntro').addEventListener('click',enterSite);
$$('[data-replay]').forEach(b=>b.addEventListener('click',showIntro));

/* 3. Mobile nav */
const nav=$('#nav'),burger=$('#burger');
burger.addEventListener('click',()=>{const o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded',false)}));

/* 4. Menu: zig-zag plates on a red / cream wave (filter by category) */
const tabs=$('#tabs'),dishes=$('#dishes');
const rupee=v=>'₹'+v;
function dish(m,i){
  const pic=m.img?`<div class="pic"><img src="${IMG(m.img)}" alt="${m.n}" loading="lazy"></div>`:'';
  const prices=m.p.map(p=>`<li>${p.l?`<span>${p.l}</span>`:''}<b>${rupee(p.v)}</b></li>`).join('');
  return `<article class="dish ${i%2?'r':'l'}${m.img?'':' nopic'}" style="grid-row:${i+1}">${pic}
  <div class="txt"><h3>${m.n}</h3>${m.d?`<p>${m.d}</p>`:''}<ul class="prices">${prices}</ul></div></article>`;
}
function render(cat){
  $$('button',tabs).forEach(b=>b.setAttribute('aria-selected',b.dataset.c===cat));
  const items=MENU.filter(m=>m.c===cat);
  // big category title sits in the empty half of the first two rows (like the reference menu)
  let h=`<h2 class="cat c1" style="grid-row:1">${cat}</h2>`;
  if(items.length>1)h+=`<h2 class="cat c2" style="grid-row:2">${cat}</h2>`;
  dishes.innerHTML=h+items.map(dish).join('');
}
tabs.innerHTML=MENU_CATEGORIES.map(c=>`<button role="tab" data-c="${c}">${c}</button>`).join('');
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)render(b.dataset.c)});
render("Ramen");

/* 5. Gallery + lightbox */
const GALLERY=[
 {f:"ramen-sushi",t:"Spicy ramen and sushi rolls",by:"Dipwanita"},
 {f:"outdoor-lanterns",t:"Outdoor seating with paper lanterns",by:"Swarupa Das"},
 {f:"dragon-bowl-ramen",t:"Ramen in a dragon-pattern bowl",by:"Debanjan Bhadra"},
 {f:"karaage-full",t:"Crispy chicken karaage",by:"Swarupa Das"},
 {f:"striped-bowl-ramen",t:"Noodles in a striped bowl",by:"Moulee Chakraborty"},
 {f:"miso-full",t:"Miso ramen, medium",by:"Pallabi Das"},
 {f:"coffee-full",t:"Cocoa-dusted coffee",by:"Shreya Sarkar"},
 {f:"sushi-and-cup",t:"Maki rolls on a wooden board",by:"Debanjan Bhadra"},
 {f:"white-bowl-ramen",t:"Ramen with egg, nori and lime",by:"Shreya Sarkar"}];
const gal=$('#gal');
gal.innerHTML=GALLERY.map((g,i)=>`<button class="g g${i}" data-i="${i}" aria-label="Open photo: ${g.t}"><img src="${IMG(g.f)}" alt="${g.t}" loading="lazy"></button>`).join('');
const lb=$('#lb');let cur=0;
function openLb(i){cur=(i+GALLERY.length)%GALLERY.length;const g=GALLERY[cur];
 $('#lbImg').src=IMG(g.f);$('#lbImg').alt=g.t;$('#lbCap').textContent=`${g.t} · Photo: ${g.by} (via Google Maps)`;
 if(!lb.open)lb.showModal();}
gal.addEventListener('click',e=>{const b=e.target.closest('.g');if(b)openLb(+b.dataset.i)});
$('#lbPrev').addEventListener('click',()=>openLb(cur-1));$('#lbNext').addEventListener('click',()=>openLb(cur+1));
$('#lbClose').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openLb(cur-1);if(e.key==='ArrowRight')openLb(cur+1)});

/* 6. Scroll reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.reveal').forEach(el=>reduce?el.classList.add('in'):io.observe(el));
$('#year').textContent=new Date().getFullYear();

/* 7. Book a table (demo: builds a summary, sends nothing) */
const dateIn=$('#bDate');dateIn.min=new Date().toISOString().slice(0,10);
let summary='';
$('#bookForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n=$('#bName').value.trim(),d=dateIn.value,t=$('#bTime').value;
  $('#bErr').hidden=!!(n&&d&&t);if(!(n&&d&&t))return;
  summary=`Table request for HOSSHI RAMEN, Kalyani: ${n}, ${$('#bGuests').value} guest(s), ${d} at ${t}.${$('#bNote').value?' Note: '+$('#bNote').value:''}`;
  $('#bSum').textContent=summary;$('#bookDone').hidden=false;$('#bookDone').scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});
});
$('#bCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(summary);$('#bCopy').textContent='Copied!'}catch(e){$('#bCopy').textContent='Select and copy the text above'}});

/* 8. Loyalty pop-up (demo concept; stamps kept in this browser only) */
const loyal=$('#loyal'),lbtn=$('#loyalBtn');let stampN=0;
try{stampN=Math.min(10,+localStorage.getItem('hosshi-stamps')||0)}catch(e){}
function drawStamps(){$('#stamps').innerHTML=Array.from({length:10},(_,i)=>`<i class="${i<stampN?'on':''}">${i<stampN?'✓':i+1}</i>`).join('');
  $('#addStamp').textContent=stampN>=10?'Free bowl unlocked!':'Add a stamp';$('#addStamp').disabled=stampN>=10;}
function toggleLoyal(open){loyal.hidden=!open;lbtn.setAttribute('aria-expanded',open)}
lbtn.addEventListener('click',()=>toggleLoyal(loyal.hidden));$('#loyalX').addEventListener('click',()=>toggleLoyal(false));
$('#addStamp').addEventListener('click',()=>{stampN=Math.min(10,stampN+1);try{localStorage.setItem('hosshi-stamps',stampN)}catch(e){}drawStamps()});
$('#getCode').addEventListener('click',()=>{const c='HOSSHI-'+Math.random().toString(36).slice(2,6).toUpperCase();$('#code').textContent=c;$('#code').hidden=false});
drawStamps();
if(!store.get('hosshi-loyal')){setTimeout(()=>{if(intro.hidden){toggleLoyal(true);store.set('hosshi-loyal','1')}},9000)}
