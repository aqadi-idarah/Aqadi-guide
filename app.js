(function(){
const init=()=>{
const $=id=>document.getElementById(id),tx=document.createElement('div');
const E=s=>(tx.textContent=s??'',tx.innerHTML);
const A=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),L=['أ','ب','ج','د'];
const course=document.body.dataset.course||'';
const lesson=document.body.dataset.lesson||'';
const logoUrl='https://cdn.jsdelivr.net/gh/aqadi-idarah/Aqadi-guide@main/logo.png';
const app=$('app');
if(!app)return;
app.innerHTML=`
<header class="hdr">
  <div class="hdr-in">
    <div class="logo"><img id="logoImg" src="${logoUrl}" alt="شعار معهد الشيخ خالد عبداللطيف العقدي"></div>
    <h1>معهد الشيخ خالد عبداللطيف العقدي</h1>
    <div class="sub">${E(course)} - ${E(lesson)} - دليل المذاكرة التفاعلي</div>
  </div>
</header>
<nav class="nav" aria-label="التنقل بين أقسام الدليل">
  <div class="nav-in">
    <div class="tabs" id="tabs">
      <a href="#s1" class="tab active" data-t="s1"><span class="tnum">١</span><span>عناصر الدرس</span></a>
      <a href="#s2" class="tab" data-t="s2"><span class="tnum">٢</span><span>المصطلحات والمفاهيم</span></a>
      <a href="#s3" class="tab" data-t="s3"><span class="tnum">٣</span><span>التقاسيم والتفريعات</span></a>
      <a href="#s4" class="tab" data-t="s4"><span class="tnum">٤</span><span>أسئلة التقييم</span></a>
    </div>
    <div class="ndiv" aria-hidden="true"></div>
    <div class="timer" aria-label="زمن المذاكرة"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg><span id="tmr">00:00</span></div>
  </div>
  <div class="ptrk"><div class="pfil" id="prog"></div></div>
</nav>
<main class="wrap">
  <section id="s1" class="sec"><div class="ban"><div class="sbadge">١</div><div><h2>عناصر الدرس</h2><p>مسار متسلسل لعرض عناصر الدرس</p></div></div><div class="step-list" id="elBox"></div></section>
  <section id="s2" class="sec"><div class="ban"><div class="sbadge">٢</div><div><h2>دليل المصطلحات والمفاهيم</h2><p>انقر على البطاقة لإظهار التعريف أو البيان</p></div></div><div class="tgrid" id="tmBox"></div></section>
  <section id="s3" class="sec"><div class="ban"><div class="sbadge">٣</div><div><h2>التقاسيم والتفريعات</h2><p>انقر لعرض التقاسيم والتفريعات</p></div></div><div class="dlist" id="dvBox"></div></section>
  <section id="s4" class="sec"><div class="ban"><div class="sbadge">٤</div><div><h2>أسئلة التقييم</h2><p>اختبر استيعابك للدرس</p></div></div><div class="qcard"><form id="qForm"></form><div class="qact"><button type="button" id="chkBtn" class="btn bgold">تحقق من إجاباتك</button><div id="qErr" class="err">عذراً، هناك أسئلة لم تجب عليها</div><div id="rBar" class="rbar"><div class="score">نتيجة التقييم: <span id="scTxt" dir="ltr">0 / 10</span></div><button type="button" id="rtyBtn" class="btn bout">أعد المحاولة</button></div></div></div><div class="fwrap"><button type="button" id="finBtn" class="btn bdark" disabled>أكملت المذاكرة</button></div></section>
</main>
<div class="modal" id="modal">
  <div class="mcard">
    <div class="mbadge">✦</div>
    <h2>مبارك! لقد أتممت مذاكرة الدرس بنجاح</h2>
    <div class="mlsn">${E(course)} — ${E(lesson)}</div>
    <div class="mstats">
      <div class="sbox"><div class="slbl">نتيجة التقييم</div><div class="sval" id="mSc">0 / 10</div></div>
      <div class="sbox"><div class="slbl">زمن المذاكرة</div><div class="sval" id="mTm">00:00</div></div>
    </div>
    <div class="mfb" id="mFb"></div>
    <button type="button" id="rstBtn" class="btn bgold">ابدأ المذاكرة من جديد</button>
  </div>
</div>`;
let tid,sec=0,sc=0,cur='',tk=0;
const lg=$('logoImg');
if(lg)lg.onerror=()=>{if(!lg.dataset.f){lg.dataset.f='1';lg.src='https://lh3.googleusercontent.com/d/10XECeFt5bZLsr0hN35L0fpFKI9R0mU5d=w1000';}else if(lg.dataset.f==='1'){lg.dataset.f='2';lg.src='https://drive.google.com/thumbnail?id=10XECeFt5bZLsr0hN35L0fpFKI9R0mU5d&sz=w1000';}else lg.style.display='none';};
const D=(typeof LESSON_DATA!=='undefined'&&LESSON_DATA)?LESSON_DATA:{};
const hide=id=>{const s=$(id),t=document.querySelector(`.tab[data-t="${id}"]`);if(s)s.hidden=true;if(t)t.hidden=true;};
if(D.elements&&D.elements.length)$('elBox').innerHTML=D.elements.map((el,i)=>{const it=el.i&&el.i.length?`<ul>${el.i.map(x=>typeof x==='string'?`<li>${E(x)}</li>`:`<li>${E(x.t)}${x.s&&x.s.length?`<ul>${x.s.map(y=>`<li>${E(y)}</li>`).join('')}</ul>`:''}</li>`).join('')}</ul>`:'';return `<div class="sitem"><div class="snode">${i+1}</div><div class="scard"><h3>${E(el.t)}</h3>${it}</div></div>`;}).join('');else hide('s1');
if(D.terms&&D.terms.length)$('tmBox').innerHTML=D.terms.map(([k,v])=>`<div class="fc"><div class="fci"><div class="ff"><h3>${E(k)}</h3></div><div class="fb"><p>${E(v)}</p></div></div></div>`).join('');else hide('s2');
if(D.divisions&&D.divisions.length)$('dvBox').innerHTML=D.divisions.map(([t,ls])=>`<details><summary>${E(t)}</summary><div class="dbody"><ul>${ls.map(x=>`<li>${E(x)}</li>`).join('')}</ul></div></details>`).join('');else hide('s3');
if(D.quiz&&D.quiz.length){$('qForm').innerHTML=D.quiz.map(([q,os,a],i)=>`<div class="qblk" data-a="${E(a)}"><div class="qtxt">${A(i+1)}. ${E(q)}</div><div class="opts">${os.map((o,j)=>`<label class="opt"><input type="radio" name="q${i+1}" value="${L[j]}"><span>${L[j]}) ${E(o)}</span></label>`).join('')}</div></div>`).join('');$('scTxt').textContent=$('mSc').textContent=`0 / ${D.quiz.length}`;}else hide('s4');
let n=1;document.querySelectorAll('.sec:not([hidden])').forEach(s=>{s.querySelector('.sbadge').textContent=A(n);const t=document.querySelector(`.tab[data-t="${s.id}"] .tnum`);if(t)t.textContent=A(n);n++;});
const fmt=s=>{const h=s/3600|0,m=s%3600/60|0,r=s%60,p=v=>String(v).padStart(2,'0');return h?`${p(h)}:${p(m)}:${p(r)}`:`${p(m)}:${p(r)}`;};
const runT=()=>{clearInterval(tid);tid=setInterval(()=>{$('tmr').textContent=fmt(++sec);},1e3);};runT();
const bar=$('prog'),nav=document.querySelector('.nav'),tl=$('tabs'),lks=[...document.querySelectorAll('.tab:not([hidden])')],scs=[...document.querySelectorAll('.sec:not([hidden])')];
const setA=id=>{if(!id||id===cur)return;cur=id;let al;lks.forEach(l=>{const m=l.dataset.t===id;l.classList.toggle('active',m);if(m)al=l;});if(al&&tl){const r1=tl.getBoundingClientRect(),r2=al.getBoundingClientRect(),d=(r2.left+r2.right-r1.left-r1.right)/2;if(Math.abs(d)>8)tl.scrollBy({left:d,behavior:'smooth'});}};
const upd=()=>{const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?Math.min(100,Math.max(0,y/h*100)):0)+'%';const lim=(nav?nav.offsetHeight:64)+90;let id=scs[0]?scs[0].id:'';if(h>0&&y>=h-24&&scs.length)id=scs[scs.length-1].id;else for(const s of scs)if(s.getBoundingClientRect().top<=lim)id=s.id;setA(id);tk=0;};
addEventListener('scroll',()=>{if(!tk){requestAnimationFrame(upd);tk=1;}},{passive:true});addEventListener('resize',upd,{passive:true});
lks.forEach(l=>l.addEventListener('click',()=>setA(l.dataset.t)));upd();
document.querySelectorAll('.fc').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('on')));
const rstQ=()=>{$('qForm').reset();document.querySelectorAll('.qblk').forEach(b=>b.classList.remove('miss'));document.querySelectorAll('.opt').forEach(l=>l.classList.remove('ok','no'));document.querySelectorAll('#qForm input').forEach(i=>i.disabled=false);$('chkBtn').style.display='inline-block';$('qErr').style.display='none';$('rBar').style.display='none';$('finBtn').disabled=true;};
$('chkBtn').addEventListener('click',()=>{const bs=document.querySelectorAll('.qblk');let fm;bs.forEach(b=>{b.classList.remove('miss');if(!b.querySelector('input:checked')&&!fm)fm=b;});if(fm){$('qErr').style.display='block';fm.classList.add('miss');fm.scrollIntoView({behavior:'smooth',block:'center'});return;}$('qErr').style.display='none';sc=0;bs.forEach(b=>{const c=b.dataset.a,ch=b.querySelector('input:checked');b.querySelectorAll('input').forEach(i=>{i.disabled=true;if(i.value===c)i.closest('.opt').classList.add('ok');});if(ch.value===c)sc++;else ch.closest('.opt').classList.add('no');});$('scTxt').textContent=`${sc} / ${bs.length}`;$('chkBtn').style.display='none';$('rBar').style.display='flex';$('finBtn').disabled=false;});
$('rtyBtn').addEventListener('click',()=>{rstQ();$('s4').scrollIntoView({behavior:'smooth'});});
const fb=s=>s===10?'ضبطٌ متقنٌ؛ نفعك الله بما تعلَّمت، وزادك علماً وعملاً':s>=8?'أداءٌ موفَّقٌ؛ تفقَّد موضع الخطأ ليرسخ الصواب، زادك الله توفيقًا':s>=6?'جهدٌ جيِّدٌ، مراجعةٌ سريعةٌ ليزداد ضبطك، سدَّدك الله':'لا تستعجل الانتقال؛ راجع الدرس بتركيز ثم أعد التقييم، فتح الله عليك';
$('finBtn').addEventListener('click',()=>{clearInterval(tid);$('mSc').textContent=`${sc} / ${document.querySelectorAll('.qblk').length}`;$('mTm').textContent=fmt(sec);$('mFb').textContent=fb(sc);$('modal').classList.add('on');});
$('rstBtn').addEventListener('click',()=>{$('modal').classList.remove('on');sec=0;$('tmr').textContent='00:00';runT();rstQ();document.querySelectorAll('.fc.on').forEach(c=>c.classList.remove('on'));document.querySelectorAll('details[open]').forEach(d=>d.removeAttribute('open'));scrollTo({top:0,behavior:'smooth'});});
};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
