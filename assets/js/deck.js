/* Deck: Keynote-style presentation engine */
(function(){
'use strict';
const {$, $$, h, esc, sleep, WEEK, QUIZ, hlJava, toast} = window.OOP;

const R = {}; // renderers by slide type

function frame(s, cls=''){
  const wk = WEEK[s.w] || WEEK[2];
  const el = h('section',{class:'slide '+(s.t||'')+' '+cls+(s.dense?' dense':''),style:{'--acc':wk.hex[0],'--acc2':wk.hex[1]}});
  const _append = el.append.bind(el); el.append = (...k)=>_append(...k.filter(x=>x!=null && x!==false));
  if (s.src) el.append(h('div',{class:'srcTag',html:`<b>Source</b>&nbsp; ${esc(s.src)}${s.fix?`<span class="fix">⚑ Accuracy note: ${esc(s.fix)}</span>`:''}`}));
  return el;
}
const kicker = s => s.kicker ? h('div',{class:'kicker'},s.kicker) : null;

/* ---- cover ---- */
R.cover = s => {
  const el = frame(s);
  el.append(h('div',{class:'kicker'},s.kicker||''),
    h('h1',{html:s.title}), h('div',{class:'sub',html:s.sub||''}),
    h('div',{class:'meta'},...(s.meta||[]).map(m=>h('span',{},m))));
  return {el, steps:[]};
};
/* ---- section opener ---- */
R.section = s => {
  const el = frame(s);
  const chips = (s.outline||[]).map((o,i)=>h('span',{'data-b':'',style:{transitionDelay:(i*90)+'ms'}},o));
  el.append(h('div',{class:'kicker'},s.kicker||`Week ${String(s.w).padStart(2,'0')}`),
    h('div',{class:'big'},'W'+String(s.w).padStart(2,'0')),
    h('h1',{html:s.title}), s.sub?h('div',{class:'sub',html:s.sub}):null,
    h('div',{class:'outline'},...chips));
  return {el, steps:[()=>chips.forEach(c=>c.classList.add('in'))]};
};
/* ---- bullets ---- */
R.bullets = s => {
  const el = frame(s);
  const lis = s.pts.map(p=>h('li',{'data-b':'',html:p}));
  el.append(kicker(s), h('h2',{html:s.title}), s.sub?h('div',{class:'sub',style:{marginTop:'-20px',marginBottom:'36px'},html:s.sub}):null, h('ul',{class:'pts'},...lis));
  if (s.nobuild){ lis.forEach(l=>l.classList.add('in')); return {el,steps:[]}; }
  return {el, steps: lis.map((li,i)=>()=>{ lis.forEach((x,j)=>{ if(j<i && s.focus) x.classList.add('dim'); }); li.classList.add('in'); })};
};
/* ---- compare (two columns) ---- */
R.compare = s => {
  const el = frame(s);
  const col = (c,cls) => h('div',{class:'col '+cls,'data-b':''},h('h3',{html:c.title}),h('ul',{},...c.pts.map(p=>h('li',{html:p}))));
  const a = col(s.a,'a'), b = col(s.b,'b');
  el.append(kicker(s), h('h2',{html:s.title}), h('div',{class:'cmp'},a,b));
  return {el, steps:[()=>a.classList.add('in'),()=>b.classList.add('in')]};
};
/* ---- poll ---- */
R.poll = s => {
  const el = frame(s,'poll');
  let done=false;
  const why = h('div',{class:'why',html:'<b style="color:#30d158">Answer:</b> '+s.why});
  const ops = s.ops.map((o,i)=>h('button',{class:'op',onclick:()=>reveal(i)},h('span',{class:'k'},'ABCD'[i]),h('span',{html:o})));
  function reveal(pick){
    if (done) return; done=true;
    ops.forEach((b,i)=>{ if(i===s.a) b.classList.add('right'); else if(i===pick) b.classList.add('wrong'); else b.classList.add('fade'); });
    why.classList.add('in');
  }
  el.append(h('div',{class:'kicker'},s.kicker||'Audience check'), h('div',{class:'q',html:s.q}), h('div',{class:'ops'},...ops), why);
  return {el, steps:[()=>reveal(-1)], noBack:true};
};
/* ---- table (access matrix etc.) ---- */
R.table = s => {
  const el = frame(s);
  const cell = v => { const m={Yes:'yes',No:'no'}; const c=m[v]||'lim'; return h('td',{class:c},v); };
  const tb = h('table',{class:'tbl'});
  tb.append(h('tr',{},...s.head.map(x=>h('th',{},x))));
  const rows = s.rows.map(r=>{ const tr=h('tr',{'data-b':''},h('td',{},r[0]),...r.slice(1).map(cell)); tr.onclick=()=>{ const was=tr.classList.contains('pick'); $$('tr',tb).forEach(x=>x.classList.remove('pick')); tb.classList.toggle('picking',!was); if(!was) tr.classList.add('pick'); }; return tr; });
  rows.forEach(r=>tb.append(r));
  el.append(kicker(s), h('h2',{html:s.title}), tb, s.foot?h('div',{class:'note',style:{marginTop:'26px'},html:s.foot}):null);
  return {el, steps: rows.map(r=>()=>r.classList.add('in'))};
};
/* ---- code ---- */
R.code = s0 => {
  let s = s0;
  const el = frame(s,'codeslide');
  const lines = s.code.replace(/\s+$/,'').split('\n');
  const n = lines.length, maxLen = Math.max(...lines.map(l=>l.length));
  // Layout choice keeps code as large as possible on a projector:
  //  side  = code left, explanation + console right (short examples)
  //  stack = code full width in two panes, explanation + console in a strip below (long examples)
  const LH = 1.42;
  // long examples: hide blank lines from display (trace line numbers still refer to the original lines)
  const compact = n > 16;
  const shown = lines.map((l,i)=>i).filter(i=>!(compact && lines[i].trim()===''));
  const fsSide = Math.min(31, 900/(maxLen*.602), 700/(shown.length*LH));
  let cut = -1, fsStack = 0;
  if (n >= 14){
    const blanks = lines.map((l,i)=>l.trim()===''?i:-1).filter(i=>i>2 && i<n-3);
    const before = i => shown.filter(j=>j<i).length;
    cut = blanks.length ? blanks.reduce((b,i)=>Math.abs(before(i)-shown.length/2)<Math.abs(before(b)-shown.length/2)?i:b) : shown[Math.floor(shown.length/2)];
    const L = shown.filter(j=>j<cut).length, Rn = shown.filter(j=>j>cut || (j===cut && lines[cut].trim()!=='')).length;
    fsStack = Math.min(31, 700/(maxLen*.602), 470/(Math.max(L,Rn)*LH));
  }
  const stack = cut>=0 && (s.cols || fsStack > fsSide + 1);
  if (!stack) cut = -1;
  const split = stack;
  const pre = h('pre'), pre2 = split ? h('pre',{style:{counterReset:`ln ${shown.filter(j=>j<cut || (j===cut && lines[cut].trim()==='')).length}`}}) : null;
  const lnEls = lines.map((l,i)=>{ const sp=h('span',{class:'ln',html:hlJava(l)||' '}); if (!shown.includes(i) || (split && i===cut && l.trim()==='')) return sp; (split && i>=cut ? pre2 : pre).append(sp); return sp; });
  const panes = split ? h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'0',flex:1,minHeight:0}},pre,h('div',{style:{borderLeft:'1px solid rgba(255,255,255,.08)',minWidth:0}},pre2)) : pre;
  const box = h('div',{class:'codebox'},h('div',{class:'bar3'},h('i'),h('i'),h('i')),panes);
  const out = h('div',{class:'out',html:'<span class="muted">Predict the output, then press ▶ Run</span>'});
  const varsEl = h('div',{class:'vars'});
  let started=false, outText='', vars={};
  const runBtn = h('button',{class:'runbtn',onclick:()=>autoRun()},'▶ Run');
  const consoleBox = h('div',{class:'console'},h('h4',{},s.outLabel||'Execution result',h('span',{class:'spacer'})),varsEl,out);
  if ((s.out||'').split('\n').length > 5) out.style.columns = 2;
  const side = h('div',{class:'side'});
  if (s.exp) side.append(h('div',{class:'panel'},h('h4',{},'Explanation'),h('p',{html:s.exp})));
  side.append(consoleBox, runBtn);
  const wrap = h('div',{class:'codewrap'+(stack?' stack':(s.wide?' wide':''))},box,side);
  el.append(kicker(s), h('h2',{html:s.title,style:{fontSize:stack?'52px':'58px',marginBottom:stack?'22px':'30px'}}), wrap);
  box.title = 'Double-click (or press Z) to focus the code';
  box.addEventListener('dblclick', ()=>toggleFocus());
  function toggleFocus(){ wrap.classList.toggle('focus'); setTimeout(fitCode, 0); }

  function paint(){
    out.innerHTML = esc(outText) + (started?'<span class="cur"></span>':'');
    varsEl.innerHTML = Object.entries(vars).map(([k,v])=>`<span class="var" data-k="${esc(k)}">${esc(k)} = <b>${esc(v)}</b></span>`).join('');
  }
  function hl(ls){ lnEls.forEach(x=>x.classList.remove('hl')); [].concat(ls||[]).forEach(n=>lnEls[n-1]&&lnEls[n-1].classList.add('hl')); box.classList.toggle('tracing', !!ls); }
  const trace = s.trace || null;
  let steps;
  if (trace){
    steps = trace.map((t,i)=>instant=>{
      if(!started){ started=true; outText=''; }
      const changed=[];
      if (t.v) for (const [k,v] of Object.entries(t.v)){ if(vars[k]!==v) changed.push(k); vars[k]=v; }
      if (t.o!=null) outText += t.o + '\n';
      if (t.p!=null) outText += t.p;
      hl(t.l);
      if (i===trace.length-1){ started=false; if(!t.keep) hl(null); }
      paint();
      if(!instant) changed.forEach(k=>{ const e=varsEl.querySelector(`[data-k="${CSS.escape(k)}"]`); if(e){ e.classList.add('chg'); setTimeout(()=>e.classList.remove('chg'),700);} });
    });
  } else {
    steps = [async instant=>{
      started=true; outText=''; paint();
      const full = s.out;
      if (instant){ outText=full; started=false; paint(); return; }
      const outLines = full.split('\n');
      for (let i=0;i<outLines.length;i++){ outText += (i?'\n':'') + outLines[i]; paint(); await sleep(260); }
      started=false; paint();
    }];
  }
  let running=false;
  async function autoRun(){
    if (running) return; running=true;
    const api = el._api;
    while (api && api.stepIndex() < steps.length){ api.advance(); await sleep(trace?650:400); if(!el.isConnected) break; }
    running=false;
  }
  setTimeout(()=>fitCode(), 0);
  function fitCode(){
    const k = split?2:1;
    const rows = split ? Math.max(pre.children.length, pre2.children.length) : pre.children.length;
    const w = box.offsetWidth/k - 100, hgt = box.offsetHeight - 100;
    if (!w || !hgt) return;
    const focus = wrap.classList.contains('focus');
    const byW = w / (maxLen*0.602), byH = hgt / (rows*1.42);
    box.style.setProperty('--cfs', Math.max(16, Math.min(focus?60:(s.cfs||31), byW, byH)).toFixed(1)+'px');
  }
  return {el, steps, fit:fitCode, focus:toggleFocus};
};
/* ---- widget ---- */
R.widget = s => {
  const el = frame(s);
  const body = h('div',{class:'wgt'});
  const _ba = body.append.bind(body); body.append = (...k)=>_ba(...k.filter(x=>x!=null && x!==false));
  el.append(kicker(s), h('h2',{html:s.title,style:{marginBottom:s.sub?'14px':'30px'}}), s.sub?h('div',{class:'sub',style:{fontSize:'32px',marginBottom:'26px'},html:s.sub}):null, body);
  const fn = (window.Widgets||{})[s.widget];
  const steps = fn ? (fn(body,s)||[]) : [];
  return {el, steps};
};

/* =================== Deck controller =================== */
function open(root, q, start){
  const deck = window.DECKS[q];
  const slides = deck.slides;
  document.body.classList.add('presenting');
  document.title = `${QUIZ[q].title} — Presentation`;
  const bg = h('div',{class:'bg'}, h('i',{style:{left:'5%',top:'0%',width:'900px',height:'900px'}}), h('i',{style:{left:'60%',top:'45%',width:'800px',height:'800px',animationDelay:'-6s'}}), h('i',{style:{left:'30%',top:'70%',width:'600px',height:'600px',animationDelay:'-11s'}}));
  const stage = h('div',{class:'stage'});
  const weeks = QUIZ[q].weeks;
  const rail = h('div',{class:'rail'}, ...weeks.map(w=>h('div',{class:'seg',style:{'--a':WEEK[w].hex[0],'--b':WEEK[w].hex[1]}},h('i'))));
  const weekbar = h('div',{class:'weekbar'}, ...weeks.map(w=>h('button',{onclick:()=>go(slides.findIndex(s=>s.w===w && s.t==='section'))},'W'+String(w).padStart(2,'0'))));
  const count = h('span',{class:'count'});
  const overview = h('div',{class:'overview'});
  const laser = h('div',{class:'laser'});
  const black = h('div',{style:{position:'absolute',inset:0,background:'#000',zIndex:45,display:'none'}});
  const hint = h('div',{class:'hint'},'→ / Space next · ← back · O overview · F full screen · Z focus code · L laser · B blank');
  const chrome = h('div',{class:'chrome'},
    h('button',{title:'Previous (←)',onclick:()=>prev()},'‹'),
    h('button',{title:'Next (→)',onclick:()=>next()},'›'),
    count, h('span',{class:'spacer',style:{flex:1}}),
    h('button',{title:'Overview (O)',onclick:()=>toggleOverview()},'▦'),
    h('button',{title:'Laser pointer (L)',onclick:()=>toggleLaser()},'◉'),
    h('button',{title:'Full screen (F)',onclick:()=>fullscreen()},'⤢'));
  const dk = h('div',{class:'deck ui'}, bg, stage, rail, h('a',{class:'home-btn',href:'#/'},'‹ Home'), weekbar, chrome, overview, black, laser, hint);
  root.append(dk);
  setTimeout(()=>{ dk.classList.remove('ui'); hint.style.opacity='0'; }, 4500);

  function scale(){
    const k = Math.min(innerWidth/1920, innerHeight/1080);
    stage.style.transform = `translate(${-960*k}px,${-540*k}px) scale(${k})`;
  }
  scale(); addEventListener('resize', scale);

  let idx=-1, step=0, cur=null;
  function build(i){
    const s = slides[i];
    const r = (R[s.t]||R.bullets)(s);
    r.el._api = { stepIndex:()=>step, advance:()=>next() };
    return r;
  }
  function setBg(w){
    const c = WEEK[w].hex;
    const orbs = bg.children; orbs[0].style.background=c[0]; orbs[1].style.background=c[1]; orbs[2].style.background=c[0];
  }
  function go(i, atEnd=false, dir){
    if (i<0 || i>=slides.length) return;
    if (dir==null) dir = i>=idx?1:-1;
    const old = cur;
    const r = build(i);
    stage.append(r.el);
    idx=i; step=0; cur=r;
    if (r.fit) requestAnimationFrame(r.fit);
    if (atEnd && !r.noBack){ r.steps.forEach(f=>f(true)); step=r.steps.length; }
    r.el.classList.add(dir>0?'pre':'left');
    if (dir<0){ r.el.classList.add('left'); }
    void r.el.offsetWidth;
    setTimeout(()=>{ r.el.classList.remove('left','pre'); r.el.classList.add('on'); if (r.fit) r.fit(); }, 30);
    if (old){ old.el.classList.remove('on'); if(dir>0) old.el.classList.add('left'); setTimeout(()=>old.el.remove(),800); }
    setBg(slides[i].w);
    update();
  }
  function rerender(toStep){
    const old=cur; const r=build(idx); r.el.classList.add('on'); r.el.style.transition='none';
    stage.append(r.el); old.el.remove(); cur=r; step=0;
    if (r.fit) r.fit();
    for (let k=0;k<toStep;k++){ r.steps[k](true); step++; }
    requestAnimationFrame(()=>{ r.el.style.transition=''; });
    update();
  }
  function next(){
    if (overview.classList.contains('on')) return;
    if (cur && step < cur.steps.length){ const f=cur.steps[step]; step++; f(false); update(); return; }
    if (idx < slides.length-1) go(idx+1,false,1);
  }
  function prev(){
    if (cur && step>0 && !cur.noBack){ rerender(step-1); return; }
    if (idx>0) go(idx-1,true,-1);
  }
  function update(){
    count.textContent = `${idx+1} / ${slides.length}`;
    const w = slides[idx].w;
    weeks.forEach((wk,j)=>{
      const ws = slides.map((s,k)=>[s,k]).filter(([s])=>s.w===wk);
      const first = ws.length?ws[0][1]:0, last = ws.length?ws[ws.length-1][1]:0;
      const pct = idx>last?100: idx<first?0: ((idx-first+1)/(last-first+1))*100;
      rail.children[j].firstChild.style.width = pct+'%';
      weekbar.children[j].classList.toggle('on', wk===w);
    });
    history.replaceState(null,'',`#/present/${q}/${idx+1}`);
  }
  function toggleOverview(){
    if (overview.classList.toggle('on')){
      overview.innerHTML='';
      weeks.forEach(w=>{
        overview.append(h('h3',{},`Week ${String(w).padStart(2,'0')} · ${WEEK[w].name}`));
        const g = h('div',{class:'grid'});
        slides.forEach((s,i)=>{ if(s.w!==w) return;
          const tt = (s.title||s.q||'').replace(/<[^>]+>/g,'');
          g.append(h('button',{class:'th'+(i===idx?' cur':''),onclick:()=>{overview.classList.remove('on'); go(i);}},h('small',{},`${i+1} · ${({code:'CODE',widget:'INTERACTIVE',poll:'CHECK',section:'WEEK',compare:'COMPARE',table:'TABLE',cover:'COVER'})[s.t]||'CONCEPT'}`),h('span',{},tt)));
        });
        overview.append(g);
      });
      const c = $('.th.cur',overview); if(c) c.scrollIntoView({block:'center'});
    }
  }
  function fullscreen(){
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.(); else document.exitFullscreen?.();
  }
  function toggleLaser(){ dk.classList.toggle('lasering'); toast(dk.classList.contains('lasering')?'Laser pointer on':'Laser pointer off'); }
  dk.addEventListener('mousemove', e=>{ laser.style.left=e.clientX+'px'; laser.style.top=e.clientY+'px'; dk.classList.add('ui'); clearTimeout(dk._t); dk._t=setTimeout(()=>dk.classList.remove('ui'),2200); });
  function onKey(e){
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName||'')) return;
    const k=e.key;
    if (['ArrowRight','PageDown',' ','Enter','ArrowDown'].includes(k)){ e.preventDefault(); if(black.style.display==='block'){black.style.display='none';return;} next(); }
    else if (['ArrowLeft','PageUp','Backspace','ArrowUp'].includes(k)){ e.preventDefault(); prev(); }
    else if (k==='Home'){ go(0); } else if (k==='End'){ go(slides.length-1); }
    else if (k==='o'||k==='O'){ toggleOverview(); }
    else if (k==='f'||k==='F'){ fullscreen(); }
    else if (k==='l'||k==='L'){ toggleLaser(); }
    else if ((k==='z'||k==='Z') && cur && cur.focus){ cur.focus(); }
    else if (k==='b'||k==='B'||k==='.'){ black.style.display = black.style.display==='block'?'none':'block'; }
    else if (k==='Escape'){ overview.classList.remove('on'); dk.classList.remove('lasering'); }
  }
  addEventListener('keydown', onKey);
  // touch swipe
  let tx=null; dk.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;},{passive:true});
  dk.addEventListener('touchend',e=>{ if(tx==null) return; const dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>60){ dx<0?next():prev(); } tx=null; });
  window.OOP_DECK_STOP = ()=>{ removeEventListener('keydown',onKey); removeEventListener('resize',scale); if(document.fullscreenElement) document.exitFullscreen?.(); };
  go(Math.max(0,Math.min(start||0,slides.length-1)));
}

window.Deck = {open, R};
})();
