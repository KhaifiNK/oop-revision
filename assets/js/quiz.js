/* Quiz: practice bank + mock exam with keyword marking */
(function(){
'use strict';
const {$, $$, h, esc, shuffle, WEEK, QUIZ, hlJava, toast, store} = window.OOP;
const wk = w => 'W'+String(w).padStart(2,'0');

/* ---------- shuffle answer options so the correct letter is random ---------- */
function shuffleOpts(m){
  if (!m.o) return m;
  const idx = shuffle([0,1,2,3].slice(0,m.o.length));
  return Object.assign({}, m, {o: idx.map(i=>m.o[i]), a: idx.indexOf(m.a)});
}

/* ---------- keyword marking ---------- */
const norm = s => ' '+String(s).toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()+' ';
function markDef(d, answer){
  const A = norm(answer);
  const groups = d.kw.map(g=>{ const hit = g.some(k=>{ const n=norm(k).trim(); return n && A.includes(' '+n); }); return {label:g[0], hit}; });
  const hits = groups.filter(g=>g.hit).length;
  const raw = answer.trim().split(/\s+/).length < 3 ? 0 : Math.min(2, Math.round((hits/d.need)*2*2)/2);
  return {groups, hits, score:raw, max:2};
}

/* ---------- link back to the exact slide ---------- */
function slideLink(q, src){
  const deck = window.DECKS[q]; if(!deck||!src) return null;
  const m = src.match(/W0(\d)\s*·\s*p\.(\d+)/); if(!m) return null;
  const key = `W0${m[1]} · p.${m[2]}`;
  let i = deck.slides.findIndex(s=>(s.src||'').includes(key));
  if (i<0){ const w=+m[1]; const p=+m[2]; let best=-1, bd=1e9; deck.slides.forEach((s,k)=>{ const mm=(s.src||'').match(/W0(\d)\s*·\s*p\.(\d+)/); if(mm && +mm[1]===w && Math.abs(+mm[2]-p)<bd){bd=Math.abs(+mm[2]-p);best=k;} }); i=best; }
  return i>=0 ? `#/present/${q}/${i+1}` : null;
}
function srcLine(q, s){
  const link = slideLink(q,s);
  return h('span',{class:'src'},'Source: '+s+' ', link?h('a',{href:link},'· open slide →'):null);
}

/* ---------- MCQ card ---------- */
function mcqCard(q, item, {onAnswer, reveal=true, chosen=null, locked=false}={}){
  const card = h('div',{class:'card'});
  card.append(h('div',{class:'qmeta'},h('span',{class:'chip w'+item.w},wk(item.w)+' · '+WEEK[item.w].name),h('span',{class:'chip'},item.topic)));
  card.append(h('div',{class:'qtext',html:item.q}));
  if (item.code) card.append(h('pre',{class:'qcode',html:hlJava(item.code)}));
  const opts = h('div',{class:'opts'});
  const btns = item.o.map((o,i)=>h('button',{class:'opt',onclick:()=>pick(i)},h('span',{class:'k'},'ABCD'[i]),h('span',{html:o})));
  btns.forEach(b=>opts.append(b)); card.append(opts);
  let done=false;
  function paintChosen(i){ btns.forEach((b,j)=>b.classList.toggle('sel',j===i)); }
  function pick(i){
    if (done || locked) return;
    if (!reveal){ paintChosen(i); onAnswer&&onAnswer(i); return; }
    done=true;
    btns.forEach((b,j)=>{ b.disabled=true; if(j===item.a) b.classList.add('right'); else if(j===i) b.classList.add('wrong'); });
    card.append(h('div',{class:'explain',html:`<b>${i===item.a?'Correct.':'Not quite.'}</b> ${item.e}`},srcLine(q,item.s)));
    onAnswer&&onAnswer(i);
  }
  if (chosen!=null) paintChosen(chosen);
  card._pick = pick;
  return card;
}

/* ---------- definition card ---------- */
function defCard(q, item, {onMark, value='', exam=false, onInput}={}){
  const card = h('div',{class:'card'});
  card.append(h('div',{class:'qmeta'},h('span',{class:'chip w'+item.w},wk(item.w)+' · '+WEEK[item.w].name),h('span',{class:'chip'},'Short definition · 2 marks · keyword-marked')));
  card.append(h('div',{class:'qtext',html:item.q}));
  const ta = h('textarea',{class:'answer',placeholder:'Write your definition in one or two sentences…'}); ta.value=value;
  if (onInput) ta.addEventListener('input',()=>onInput(ta.value));
  card.append(ta);
  if (!exam){
    const res = h('div');
    const btn = h('button',{class:'btn btn-primary',style:{marginTop:'16px'},onclick:()=>{
      if (ta.value.trim().length<3){ toast('Write an answer first'); return; }
      const r = markDef(item, ta.value); res.innerHTML=''; res.append(defResult(q,item,r)); onMark&&onMark(r);
    }},'Mark my answer');
    card.append(btn,res);
  }
  return card;
}
function defResult(q,item,r){
  const cls = r.score===2?'ok':r.score>0?'part':'bad';
  return h('div',{class:'explain'},
    h('div',{class:'row'},h('span',{class:'verdict '+cls},`${r.score} / 2 marks`),h('span',{style:{color:'var(--ink-3)',fontSize:'15px'}},`${r.hits} of ${r.groups.length} key ideas found · ${item.need} needed for full marks`)),
    h('div',{style:{margin:'10px 0'}},...r.groups.map(g=>h('span',{class:'kw '+(g.hit?'hit':'miss')},(g.hit?'✓ ':'✗ ')+g.label))),
    h('div',{},h('b',{},'Model answer: '),item.model),
    srcLine(q,item.s));
}

/* =================== PRACTICE =================== */
function practice(root, q){
  const bank = window.BANKS[q]; const weeks = QUIZ[q].weeks;
  document.title = `${QUIZ[q].title} — Question bank`;
  let mode='mcq', week=0, order=[], pos=0, right=0, answered=0;
  const page = h('main',{class:'page'});
  const segW = h('div',{class:'seg'}), segM = h('div',{class:'seg'});
  const stage = h('div');
  const prog = h('div',{class:'progress'},h('i',{style:{width:'0%'}}));
  const stat = h('div',{style:{fontWeight:600,color:'var(--ink-3)'}});
  page.append(
    h('div',{class:'page-head'},h('div',{},h('div',{class:'eyebrow'},QUIZ[q].title+' · '+weeks.map(wk).join(', ')),h('h1',{},'Question bank')),
      h('div',{class:'row'},segM,segW)),
    h('div',{class:'row'},stat,h('span',{class:'spacer'}),h('a',{class:'btn btn-outline',href:`#/mock/${q}`},'Take the mock exam →')),
    prog, stage);
  root.append(page);
  [['mcq',`MCQs (${bank.mcq.length})`],['def',`Definitions (${bank.def.length})`]].forEach(([k,l])=>segM.append(h('button',{class:k===mode?'on':'',onclick:e=>{mode=k;$$('button',segM).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');reset();}},l)));
  [0,...weeks].forEach(w=>segW.append(h('button',{class:w===week?'on':'',onclick:e=>{week=w;$$('button',segW).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');reset();}},w?wk(w):'All weeks')));
  function pool(){ return (mode==='mcq'?bank.mcq:bank.def).filter(x=>!week||x.w===week); }
  function reset(){ order=shuffle(pool()).map(shuffleOpts); pos=0; right=0; answered=0; show(); }
  function show(){
    stage.innerHTML='';
    prog.firstChild.style.width = (order.length?pos/order.length*100:0)+'%';
    stat.textContent = mode==='mcq' ? `Question ${Math.min(pos+1,order.length)} of ${order.length} · ${right}/${answered} correct` : `Definition ${Math.min(pos+1,order.length)} of ${order.length}`;
    if (pos>=order.length){
      stage.append(h('div',{class:'card',style:{textAlign:'center'}},h('h2',{style:{fontSize:'40px',margin:'0 0 8px'}},'Set complete'),
        h('p',{style:{fontSize:'20px',color:'var(--ink-3)'}}, mode==='mcq'?`You answered ${right} of ${answered} correctly (${answered?Math.round(right/answered*100):0}%).`:'Compare your answers with the model answers and review the linked slides.'),
        h('div',{class:'row',style:{justifyContent:'center',marginTop:'16px'}},h('button',{class:'btn btn-primary',onclick:reset},'Shuffle & restart'),h('a',{class:'btn btn-outline',href:`#/mock/${q}`},'Mock exam'))));
      return;
    }
    const item = order[pos];
    const next = h('button',{class:'btn btn-primary',onclick:()=>{pos++;show();}},pos===order.length-1?'Finish':'Next →');
    const card = mode==='mcq' ? mcqCard(q,item,{onAnswer:i=>{answered++; if(i===item.a) right++; stat.textContent=`Question ${pos+1} of ${order.length} · ${right}/${answered} correct`;}}) : defCard(q,item);
    stage.append(card, h('div',{class:'row',style:{marginTop:'18px'}},h('button',{class:'btn btn-outline',onclick:()=>{ if(pos>0){pos--;show();} }},'← Back'),h('span',{class:'spacer'}),next));
    stage._card = card;
  }
  root._key = e=>{
    if (/TEXTAREA|INPUT/.test(document.activeElement.tagName)) return;
    const c = stage._card; const k=e.key.toUpperCase();
    if (mode==='mcq' && c && ['1','2','3','4','A','B','C','D'].includes(k)) c._pick(('1234'.includes(k)?+k:'ABCD'.indexOf(k)+1)-1);
    if ((e.key==='Enter' && document.activeElement.tagName!=='BUTTON') || e.key==='ArrowRight'){ const b=$$('.btn-primary',stage).pop(); if(b) b.click(); }
  };
  document.addEventListener('keydown', root._key);
  window.OOP_DECK_STOP = ()=>document.removeEventListener('keydown',root._key);
  reset();
}

/* =================== MOCK EXAM =================== */
function pickStratified(items, weeks, counts){
  // counts: array aligned with shuffled weeks; prefer distinct topics within each week
  const out=[];
  weeks.forEach((w,i)=>{
    const byTopic={}; items.filter(x=>x.w===w).forEach(x=>(byTopic[x.topic]=byTopic[x.topic]||[]).push(x));
    const topics = shuffle(Object.keys(byTopic)); topics.forEach(t=>byTopic[t]=shuffle(byTopic[t]));
    let k=0, guard=0;
    while (out.filter(x=>x.w===w).length < counts[i] && guard++<200){ const t=topics[k%topics.length]; if(byTopic[t].length) out.push(byTopic[t].pop()); k++; }
  });
  return out;
}
function buildExam(q){
  const bank = window.BANKS[q]; const weeks = shuffle(QUIZ[q].weeks);
  const mcq = shuffle(pickStratified(bank.mcq, weeks, [4,3,3])).map(shuffleOpts);
  const def = shuffle(pickStratified(bank.def, shuffle(QUIZ[q].weeks), [2,2,1]));
  return {mcq, def};
}

function mock(root, q){
  document.title = `${QUIZ[q].title} — Mock exam`;
  const page = h('main',{class:'page'}); root.append(page);
  const weeks = QUIZ[q].weeks;
  const best = store.get('best.'+q,null);
  page.append(
    h('div',{class:'page-head'},h('div',{},h('div',{class:'eyebrow'},QUIZ[q].title+' · '+weeks.map(w=>wk(w)+' '+WEEK[w].name).join(' · ')),h('h1',{},'Mock exam'))),
    h('div',{class:'card'},
      h('p',{style:{fontSize:'21px',margin:'0 0 6px'}},'A fresh paper is generated every attempt from the question bank and is balanced so that ',h('b',{},'every week and its main topics are tested'),'.'),
      h('div',{class:'intro-grid'},
        h('div',{class:'cell'},h('b',{},'10'),'multiple-choice questions · 1 mark each · split 4 / 3 / 3 across the three weeks'),
        h('div',{class:'cell'},h('b',{},'5'),'short definitions · 2 marks each · auto-marked by key ideas (keywords)'),
        h('div',{class:'cell'},h('b',{},'20'),'marks in total · 25-minute timer · full review with slide links at the end')),
      h('p',{style:{color:'var(--ink-3)',fontSize:'17px'}},'Keyword marking: your definition earns marks for each key idea it contains (synonyms accepted). Write complete sentences — the model answer and the matched keywords are shown afterwards.'),
      best?h('p',{style:{fontWeight:600}},`Your best so far: ${best.score}/${best.total}`):null,
      h('div',{class:'row',style:{marginTop:'10px'}},h('button',{class:'btn btn-primary',onclick:()=>start()},'Start mock exam'),h('a',{class:'btn btn-outline',href:`#/practice/${q}`},'Practise first'))));

  function start(){
    const ex = buildExam(q);
    const items = [...ex.mcq.map(x=>({kind:'mcq',x})), ...ex.def.map(x=>({kind:'def',x}))];
    const ans = items.map(()=>null);
    let cur=0, secs=25*60, timerId;
    page.innerHTML='';
    const dots = h('div',{class:'dots'});
    const timer = h('span',{class:'timer'});
    const body = h('div');
    const prog = h('div',{class:'progress'},h('i'));
    page.append(h('div',{class:'page-head'},h('div',{},h('div',{class:'eyebrow'},QUIZ[q].title+' · Mock exam'),h('h1',{style:{fontSize:'40px'}},'Answer all 15 questions')),h('div',{class:'row'},timer,h('button',{class:'btn btn-primary',onclick:()=>submit()},'Submit'))),dots,prog,body);
    const tick=()=>{ secs--; timer.textContent=`⏱ ${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}`; if(secs<=0){ clearInterval(timerId); toast('Time is up — submitting'); submit(true); } };
    timerId=setInterval(tick,1000); secs++; tick();
    window.OOP_DECK_STOP = ()=>clearInterval(timerId);
    function paintDots(){
      dots.innerHTML='';
      items.forEach((it,i)=>dots.append(h('button',{class:'dot'+(it.kind==='def'?' def':'')+(ans[i]!=null&&ans[i]!==''?' done':'')+(i===cur?' cur':''),onclick:()=>{cur=i;show();},title:it.kind==='def'?'Definition':'MCQ'},String(i+1))));
      prog.firstChild.style.width = (ans.filter(a=>a!=null&&a!=='').length/items.length*100)+'%';
    }
    function show(){
      paintDots(); body.innerHTML='';
      const it = items[cur];
      const label = h('div',{class:'qmeta'},`Question ${cur+1} of ${items.length} · ${it.kind==='mcq'?'Multiple choice · 1 mark':'Short definition · 2 marks'}`);
      const card = it.kind==='mcq' ? mcqCard(q,it.x,{reveal:false,chosen:ans[cur],onAnswer:i=>{ans[cur]=i;paintDots();}}) : defCard(q,it.x,{exam:true,value:ans[cur]||'',onInput:v=>{ans[cur]=v;paintDots();}});
      body.append(label,card,h('div',{class:'row',style:{marginTop:'18px'}},
        h('button',{class:'btn btn-outline',disabled:cur===0?true:null,onclick:()=>{cur--;show();}},'← Previous'),h('span',{class:'spacer'}),
        cur<items.length-1?h('button',{class:'btn btn-primary',onclick:()=>{cur++;show();}},'Next →'):h('button',{class:'btn btn-primary',onclick:()=>submit()},'Submit exam')));
    }
    function submit(force){
      const missing = ans.filter(a=>a==null||a==='').length;
      if (!force && missing && !confirm(`${missing} question(s) unanswered. Submit anyway?`)) return;
      clearInterval(timerId); results(items, ans);
    }
    show();
  }

  function results(items, ans){
    page.innerHTML=''; window.scrollTo(0,0);
    let score=0; const total=items.length*0 + 10 + 10;
    const perWeek={}; QUIZ[q].weeks.forEach(w=>perWeek[w]={got:0,max:0});
    const rows = items.map((it,i)=>{
      if (it.kind==='mcq'){ const ok = ans[i]===it.x.a; const s=ok?1:0; score+=s; perWeek[it.x.w].got+=s; perWeek[it.x.w].max+=1; return {it,i,s,max:1}; }
      const r = markDef(it.x, ans[i]||''); score+=r.score; perWeek[it.x.w].got+=r.score; perWeek[it.x.w].max+=2; return {it,i,s:r.score,max:2,r};
    });
    const pct = Math.round(score/total*100);
    const prev = store.get('best.'+q,null); if(!prev || score>prev.score) store.set('best.'+q,{score,total});
    const C=2*Math.PI*96;
    const ring = h('div',{class:'ring',html:`<svg width="220" height="220"><circle cx="110" cy="110" r="96" fill="none" stroke="#e8e8ed" stroke-width="18"/><circle cx="110" cy="110" r="96" fill="none" stroke="${pct>=70?'#1f9d55':pct>=50?'#c77700':'#e0352b'}" stroke-width="18" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" style="transition:stroke-dashoffset 1.4s cubic-bezier(.22,.61,.36,1)"/></svg><div class="val"><div>${score}<small>out of ${total}</small></div></div>`});
    requestAnimationFrame(()=>requestAnimationFrame(()=>{ ring.querySelectorAll('circle')[1].style.strokeDashoffset = C*(1-score/total); }));
    const msg = pct>=85?'Excellent — you are ready.':pct>=70?'Good — review the weak spots below.':pct>=50?'Getting there — revisit the linked slides.':'Review each week’s slides, then try again.';
    const bars = h('div',{class:'bars'}, ...QUIZ[q].weeks.map(w=>{ const p=perWeek[w]; const r=p.max?p.got/p.max:0; return h('div',{class:'bar'},h('span',{},wk(w)),h('div',{class:'t'},h('i',{style:{width:(r*100)+'%',background:`linear-gradient(90deg,${WEEK[w].hex[0]},${WEEK[w].hex[1]})`}})),h('span',{},`${p.got}/${p.max}`)); }));
    const weak = QUIZ[q].weeks.filter(w=>perWeek[w].max && perWeek[w].got/perWeek[w].max<0.7);
    page.append(
      h('div',{class:'page-head'},h('div',{},h('div',{class:'eyebrow'},QUIZ[q].title+' · Mock exam result'),h('h1',{},msg))),
      h('div',{class:'card'},h('div',{style:{display:'grid',gridTemplateColumns:'260px 1fr',gap:'30px',alignItems:'center'}},ring,
        h('div',{},h('div',{style:{fontSize:'22px',fontWeight:700}},`${pct}% · MCQs ${rows.filter(r=>r.it.kind==='mcq').reduce((a,r)=>a+r.s,0)}/10 · Definitions ${rows.filter(r=>r.it.kind==='def').reduce((a,r)=>a+r.s,0)}/10`),bars,
          weak.length?h('p',{style:{margin:0,color:'var(--ink-2)'}},'Focus next on: ',...weak.map(w=>h('a',{href:`#/present/${q}/${window.DECKS[q].slides.findIndex(s=>s.t==='section'&&s.w===w)+1}`,style:{marginRight:'14px',fontWeight:600}},`${wk(w)} ${WEEK[w].name} →`))):h('p',{style:{margin:0,color:'var(--green)',fontWeight:600}},'All three weeks at 70% or above.')))),
      h('div',{class:'row',style:{margin:'22px 0'}},h('button',{class:'btn btn-primary',onclick:()=>mock((root.innerHTML='',root.append(nav2()),root),q)},'New mock exam'),h('a',{class:'btn btn-outline',href:`#/practice/${q}`},'Question bank'),h('a',{class:'btn btn-outline',href:'#/'},'Home')),
      h('h2',{style:{fontSize:'30px',letterSpacing:'-.02em'}},'Review'),
      h('div',{class:'card'},...rows.map(r=>review(r,ans[r.i]))));
  }
  function nav2(){ return window.OOP.nav(q==='q1'?'m1':'m2'); }
  function review(r, a){
    const it=r.it, x=it.x;
    const verdict = h('span',{class:'verdict '+(r.s===r.max?'ok':r.s>0?'part':'bad')},`${r.s}/${r.max}`);
    const head = h('div',{class:'row',style:{marginBottom:'8px'}},h('b',{},`Q${r.i+1}`),h('span',{class:'chip w'+x.w},wk(x.w)),h('span',{class:'chip'},x.topic),h('span',{class:'spacer'}),verdict);
    if (it.kind==='mcq'){
      return h('div',{class:'review-item'},head,h('div',{style:{fontSize:'20px',fontWeight:600},html:x.q}),x.code?h('pre',{class:'qcode',style:{fontSize:'15px',margin:'10px 0'},html:hlJava(x.code)}):null,
        h('div',{style:{marginTop:'8px'}},'Your answer: ',h('b',{html:a==null?'— (no answer)':'ABCD'[a]+'. '+x.o[a]})),
        a===x.a?null:h('div',{},'Correct answer: ',h('b',{style:{color:'var(--green)'},html:'ABCD'[x.a]+'. '+x.o[x.a]})),
        h('div',{class:'explain',html:x.e},srcLine(q,x.s)));
    }
    return h('div',{class:'review-item'},head,h('div',{style:{fontSize:'20px',fontWeight:600},html:x.q}),
      h('div',{style:{margin:'8px 0',padding:'14px 18px',background:'#f5f5f7',borderRadius:'12px',whiteSpace:'pre-wrap'}},a&&a.trim()?a:'— (no answer)'),
      defResult(q,x,r.r));
  }
}

window.Quiz = {practice, mock, markDef};
})();
