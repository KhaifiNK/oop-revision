/* Core: helpers, Java highlighter, router, landing page */
(function(){
'use strict';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const h = (tag, attrs={}, ...kids) => {
  const el = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs||{})){
    if (v==null || v===false) continue;
    if (k==='class') el.className=v;
    else if (k==='html') el.innerHTML=v;
    else if (k==='style' && typeof v==='object'){ for (const [p,val] of Object.entries(v)){ if (p.startsWith('--')) el.style.setProperty(p,val); else el.style[p]=val; } }
    else if (k.startsWith('on')) el.addEventListener(k.slice(2),v);
    else el.setAttribute(k, v===true?'':v);
  }
  for (const kid of kids.flat()){ if (kid==null||kid===false) continue; el.append(kid.nodeType?kid:document.createTextNode(kid)); }
  return el;
};
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const WEEK = {
  2:{name:'Programming Concepts', a:'var(--w2a)', b:'var(--w2b)', hex:['#2997ff','#5ac8fa']},
  3:{name:'Classes, Objects & Methods I', a:'var(--w3a)', b:'var(--w3b)', hex:['#bf5af2','#ff6ac1']},
  4:{name:'Classes, Objects & Methods II', a:'var(--w4a)', b:'var(--w4b)', hex:['#ff9f0a','#ffd60a']},
  5:{name:'Inheritance', a:'var(--w5a)', b:'var(--w5b)', hex:['#30d158','#64d2ff']},
  6:{name:'Packages & Interfaces', a:'var(--w6a)', b:'var(--w6b)', hex:['#5e5ce6','#2997ff']},
  7:{name:'Exception Handling & Multithreading', a:'var(--w7a)', b:'var(--w7b)', hex:['#ff453a','#ff9f0a']}
};
const QUIZ = {
  q1:{title:'Quiz 1', weeks:[2,3,4]},
  q2:{title:'Quiz 2', weeks:[5,6,7]}
};

/* ---------- Java syntax highlighter ---------- */
const KW = new Set('abstract assert boolean break byte case catch char class const continue default do double else enum extends final finally float for goto if implements import instanceof int interface long native new package private protected public return short static strictfp super switch synchronized this throw throws transient try void volatile while var true false null'.split(' '));
const PRIM = new Set('boolean byte char double float int long short void'.split(' '));
function hlJava(src){
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|“[^”]*”|'(?:\\.|[^'\\])')|(@[A-Za-z]+)|(\b\d+(?:\.\d+)?[LFDlfd]?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
  let out='', last=0, m;
  while ((m=re.exec(src))){
    out += esc(src.slice(last, m.index)); last = re.lastIndex;
    const [tok,com,str,ann,num,word] = m;
    if (com) out += `<span class="tk-c">${esc(com)}</span>`;
    else if (str) out += `<span class="tk-s">${esc(str)}</span>`;
    else if (ann) out += `<span class="tk-a">${esc(ann)}</span>`;
    else if (num) out += `<span class="tk-n">${esc(num)}</span>`;
    else if (word){
      if (PRIM.has(word)) out += `<span class="tk-k">${word}</span>`;
      else if (KW.has(word)) out += `<span class="tk-k">${word}</span>`;
      else if (/^[A-Z]/.test(word)) out += `<span class="tk-t">${word}</span>`;
      else if (src[re.lastIndex]==='(') out += `<span class="tk-f">${word}</span>`;
      else out += word;
    }
  }
  return out + esc(src.slice(last));
}

/* ---------- toast ---------- */
let toastT;
function toast(msg){
  let t = $('.toast'); if(!t){ t=h('div',{class:'toast'}); document.body.append(t); }
  t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('show'),2200);
}

/* ---------- storage ---------- */
const store = {
  get(k,d){ try{ const v=localStorage.getItem('oop.'+k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem('oop.'+k, JSON.stringify(v)); }catch(e){} }
};

/* ---------- nav ---------- */
function nav(active){
  return h('nav',{class:'nav'},
    h('a',{class:'brand',href:'#/'},h('i'),'OOP Revision'),
    h('div',{class:'links'},
      h('a',{href:'#/present/q1',class:active==='p1'?'on':''},'Quiz 1 Deck'),
      h('a',{href:'#/practice/q1',class:active==='b1'?'on':''},'Quiz 1 Bank'),
      h('a',{href:'#/mock/q1',class:active==='m1'?'on':''},'Quiz 1 Mock'),
      h('a',{href:'#/present/q2',class:active==='p2'?'on':''},'Quiz 2 Deck'),
      h('a',{href:'#/practice/q2',class:active==='b2'?'on':''},'Quiz 2 Bank'),
      h('a',{href:'#/mock/q2',class:active==='m2'?'on':''},'Quiz 2 Mock')
    )
  );
}

/* ---------- landing ---------- */
function landing(root){
  const counts = q => {
    const b = (window.BANKS||{})[q]||{mcq:[],def:[]};
    const d = (window.DECKS||{})[q]||{slides:[]};
    return {mcq:b.mcq.length, def:b.def.length, slides:d.slides.length};
  };
  const card = (q, orbs, bullets) => {
    const c = counts(q), best = store.get('best.'+q,null);
    return h('article',{class:'qcard'},
      ...orbs.map(([x,y,s,col,d])=>h('i',{class:'orb',style:{left:x,top:y,width:s,height:s,background:col,animationDelay:d}})),
      h('div',{class:'tag'},QUIZ[q].title+' revision'),
      h('h2',{},QUIZ[q].title),
      h('div',{class:'weeks'}, ...QUIZ[q].weeks.map(w=>h('span',{class:'wk'},`W${String(w).padStart(2,'0')} · ${WEEK[w].name}`))),
      h('ul',{}, ...bullets.map(b=>h('li',{},b)), h('li',{},`${c.slides} slides · ${c.mcq} MCQs · ${c.def} definition questions`)),
      h('div',{class:'actions'},
        h('a',{class:'btn btn-primary',href:`#/present/${q}`},'▶  Present'),
        h('a',{class:'btn btn-ghost',href:`#/practice/${q}`},'Question bank'),
        h('a',{class:'btn btn-ghost',href:`#/mock/${q}`},'Mock exam')),
      h('div',{class:'best'}, best?`Best mock score: ${best.score}/${best.total} (${Math.round(best.score/best.total*100)}%)`:'No mock exam attempted yet')
    );
  };
  root.append(
    nav(''),
    h('main',{class:'wrap'},
      h('section',{class:'hero'},
        h('div',{class:'eyebrow'},'Object-Oriented Programming · Java · CAT | NUST · Fall 2026/2027'),
        h('h1',{},'Revise OOP.',h('br'),h('span',{class:'grad'},'Live.')),
        h('p',{class:'lead'},'Two interactive presentations built directly from the Week 2–7 lecture slides, with live code tracing, hands-on visual models, a question bank, and keyword-marked mock exams.')
      ),
      h('section',{class:'quiz-cards'},
        card('q1',[['-10%','-20%','420px','#2997ff','0s'],['55%','40%','380px','#bf5af2','-4s'],['20%','70%','300px','#ff9f0a','-8s']],
          ['Variables, data types, operators, control flow, arrays','Classes, objects, methods, access specifiers, this','Constructors, overloading, static, garbage collection, finalize()']),
        card('q2',[['-10%','-20%','420px','#30d158','0s'],['55%','40%','380px','#5e5ce6','-4s'],['20%','70%','300px','#ff453a','-8s']],
          ['Inheritance, super, final, method overriding','Packages, import, interfaces, classes vs. interfaces','Exceptions, try/catch/finally, throw/throws, threads'])
      ),
      h('section',{class:'features'},
        feature('▶','#0071e3','Keynote-style decks','Full-screen 16:9 stage that scales to any projector. Press → to build each point, O for overview, F for full screen, L for a laser pointer.'),
        feature('⌁','#30d158','Live code tracing','Every code example can be run on stage. Key examples step line by line with variables updating, exactly like the lecture output.'),
        feature('✓','#bf5af2','Exam-ready checks','Large MCQ bank with explanations and slide references, plus mock exams of 10 MCQs and 5 keyword-marked definitions.')
      ),
      h('p',{class:'foot'},'Every statement is traced to a lecture slide (shown on each slide as “Source”). Where a slide contained an error, the correction is marked and cited.')
    )
  );
}
function feature(ico,col,t,p){ return h('div',{class:'feature'},h('div',{class:'ico',style:{background:col}},ico),h('h3',{},t),h('p',{},p)); }

/* ---------- router ---------- */
function route(){
  const root = $('#app');
  document.body.classList.remove('presenting');
  if (window.OOP_DECK_STOP) { window.OOP_DECK_STOP(); window.OOP_DECK_STOP=null; }
  root.innerHTML='';
  const parts = location.hash.replace(/^#\/?/,'').split('/');
  const [view,q,arg] = parts;
  window.scrollTo(0,0);
  if (view==='present' && QUIZ[q]) return window.Deck.open(root,q,parseInt(arg||'1',10)-1);
  if (view==='practice' && QUIZ[q]) { root.append(nav(q==='q1'?'b1':'b2')); return window.Quiz.practice(root,q); }
  if (view==='mock' && QUIZ[q]) { root.append(nav(q==='q1'?'m1':'m2')); return window.Quiz.mock(root,q); }
  landing(root);
  document.title = 'OOP Revision — Quiz 1 & Quiz 2';
}
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);

window.OOP = {$, $$, esc, h, sleep, shuffle, WEEK, QUIZ, hlJava, toast, store, nav};
})();
