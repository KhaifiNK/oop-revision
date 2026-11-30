/* Interactive visual models used inside the decks */
(function(){
'use strict';
const {h, esc, sleep, hlJava} = window.OOP;
const W = {};
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs) => { const e=document.createElementNS(NS,tag); for(const k in attrs) e.setAttribute(k,attrs[k]); return e; };

function stageBox(body, height){
  const box = h('div',{class:'stagebox',style:{height:height+'px',flex:'none'}});
  const svg = svgEl('svg',{class:'svgfill',viewBox:`0 0 1640 ${height}`,preserveAspectRatio:'none'});
  const defs = svgEl('defs',{});
  [['ah','#8e8e93'],['ahA','#ffd60a'],['ahR','#ff453a'],['ahG','#30d158']].forEach(([id,c])=>{
    const m = svgEl('marker',{id,viewBox:'0 0 10 10',refX:'9',refY:'5',markerWidth:'7',markerHeight:'7',orient:'auto-start-reverse'});
    m.append(svgEl('path',{d:'M0,0 L10,5 L0,10 z',fill:c})); defs.append(m);
  });
  svg.append(defs); box.append(svg); body.append(box);
  return {box, svg};
}
function arrow(svg, x1,y1,x2,y2, {color='#8e8e93', mark='ah', dash, width=4, curve=0}={}){
  const mx=(x1+x2)/2, my=(y1+y2)/2 - curve;
  const p = svgEl('path',{d:`M${x1},${y1} Q${mx},${my} ${x2},${y2}`,fill:'none',stroke:color,'stroke-width':width,'marker-end':`url(#${mark})`,'stroke-linecap':'round'});
  if (dash) p.setAttribute('stroke-dasharray',dash);
  p.style.transition='opacity .5s'; svg.append(p); return p;
}
const pill = (label, on, cls='') => h('button',{class:'pill '+cls,onclick:on,html:label});
const codeLine = src => h('span',{class:'mono',html:hlJava(src)});

/* ====================== W02 ====================== */
W.types = (body) => {
  const fam = [
    ['Integer','byte · short · int · long','Whole numbers'],
    ['Floating-point','float · double','Numbers with fractions'],
    ['Character','char','A single Unicode character'],
    ['Boolean','boolean','true or false'],
    ['Reference (non-primitive)','String · arrays · objects · classes','Refer to objects']];
  const grid = h('div',{style:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'26px'}});
  const cards = fam.map(([t,m,d],i)=>h('div',{class:'flowstep','data-b':'',style:i===4?{gridColumn:'2 / span 2',borderStyle:'dashed'}:{}},
    h('span',{class:'n'},i<4?'PRIMITIVE':'NOT PRIMITIVE'), h('div',{style:{fontSize:'40px',fontWeight:800,marginBottom:'8px'}},t),
    h('div',{class:'mono',style:{fontSize:'34px',color:'#fff'}},m), h('div',{class:'note',style:{marginTop:'8px'}},d)));
  cards.forEach(c=>{ c.onclick=()=>{ cards.forEach(x=>x.classList.remove('on')); c.classList.add('on'); }; grid.append(c); });
  body.append(grid);
  return cards.map(c=>()=>c.classList.add('in'));
};

W.oplab = (body) => {
  let a=17, b=5;
  const ra = h('input',{type:'range',class:'rng',min:0,max:30,value:a});
  const rb = h('input',{type:'range',class:'rng',min:1,max:12,value:b});
  const la = h('span',{class:'big-readout'}), lb=h('span',{class:'big-readout'});
  body.append(h('div',{class:'ctrls',style:{gap:'40px'}},h('span',{class:'lbl'},'int a ='),la,ra,h('span',{class:'lbl'},'int b ='),lb,rb));
  const grid = h('div',{style:{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'16px'}});
  body.append(grid);
  const exprs = [
    ['Arithmetic','a + b',()=>a+b],['Arithmetic','a - b',()=>a-b],['Arithmetic','a * b',()=>a*b],
    ['Arithmetic','a / b',()=>Math.trunc(a/b)],['Arithmetic','a % b',()=>a%b],['Relational','a == b',()=>a===b],
    ['Relational','a != b',()=>a!==b],['Relational','a < b',()=>a<b],['Relational','a >= b',()=>a>=b],
    ['Logical','a > 10 && b > 3',()=>a>10&&b>3],['Logical','a > 10 || b > 3',()=>a>10||b>3],['Logical','!(a > b)',()=>!(a>b)]];
  const cells = exprs.map(([cat,e])=>{ const v=h('div',{class:'big-readout',style:{fontSize:'44px'}}); const c=h('div',{class:'panel',style:{padding:'16px 24px'}},h('div',{class:'lbl',style:{fontSize:'20px'}},cat),h('div',{class:'mono',style:{fontSize:'28px',margin:'2px 0 4px'}},e),v); grid.append(c); return v; });
  function paint(){ la.textContent=a; lb.textContent=b; exprs.forEach(([,,f],i)=>{ const r=f(); cells[i].textContent=String(r); cells[i].style.color = typeof r==='boolean'?(r?'#30d158':'#ff453a'):'#fff'; }); }
  ra.oninput=()=>{a=+ra.value;paint();}; rb.oninput=()=>{b=+rb.value;paint();};
  body.append(h('div',{class:'note',style:{fontSize:'26px'}},'Integer division truncates (',h('b',{},'17 / 5 = 3'),'); ',h('b',{},'%'),' gives the remainder. Relational and logical expressions produce a boolean.'));
  paint();
};

W.bits = (body) => {
  let a=6, b=3, op='&';
  const N=5;
  const ops = {'&':(x,y)=>x&y,'|':(x,y)=>x|y,'^':(x,y)=>x^y,'<< 1':x=>x<<1,'>> 1':x=>x>>1};
  const opBtns = Object.keys(ops).map(k=>pill('a '+esc(k)+(k.includes('1')?'':' b'),()=>{op=k;paint();},'mono'));
  const ra = h('input',{type:'range',class:'rng',min:0,max:15,value:a,style:{width:'300px'}});
  const rb = h('input',{type:'range',class:'rng',min:0,max:15,value:b,style:{width:'300px'}});
  ra.oninput=()=>{a=+ra.value;paint();}; rb.oninput=()=>{b=+rb.value;paint();};
  body.append(h('div',{class:'ctrls'},...opBtns,h('span',{style:{width:'30px'}}),h('span',{class:'lbl'},'a'),ra,h('span',{class:'lbl'},'b'),rb));
  const rows = h('div',{style:{display:'grid',gap:'18px',marginTop:'10px'}});
  body.append(rows);
  const mk = label => { const bits=[...Array(N)].map(()=>h('div',{class:'bit'},'0')); const dec=h('div',{class:'big-readout',style:{width:'160px',textAlign:'right'}}); const lab=h('div',{class:'mono',style:{width:'220px',fontSize:'34px',color:'#a1a1a6'}},label); rows.append(h('div',{class:'bitrow'},lab,...bits,h('span',{style:{width:'30px'}}),h('span',{class:'lbl'},'= '),dec)); return {bits,dec,lab}; };
  const rA=mk('a'), rB=mk('b'), rR=mk('result');
  rows.lastChild.style.borderTop='2px solid rgba(255,255,255,.2)'; rows.lastChild.style.paddingTop='18px';
  function set(r,v){ const s=v.toString(2).padStart(N,'0').slice(-N); r.bits.forEach((x,i)=>{ x.textContent=s[i]; x.classList.toggle('one',s[i]==='1'); }); r.dec.textContent=v; }
  function paint(){
    opBtns.forEach(x=>x.classList.toggle('on',x.textContent.includes(op)));
    const unary = op.includes('1');
    set(rA,a); set(rB,b); rB.bits.forEach(x=>x.style.opacity=unary?'.2':'1'); rB.dec.style.opacity=unary?'.2':'1';
    const r = ops[op](a,b); set(rR,r); rR.lab.textContent = 'a '+op+(unary?'':' b');
  }
  paint();
};

W.ladder = (body) => {
  let mark=84;
  const r = h('input',{type:'range',class:'rng',min:0,max:100,value:mark,style:{width:'900px'}});
  const read = h('span',{class:'big-readout'});
  body.append(h('div',{class:'ctrls',style:{gap:'30px'}},h('span',{class:'lbl'},'int mark ='),read,r));
  const conds = [['if (mark >= 90)',m=>m>=90,'Grade A'],['else if (mark >= 80)',m=>m>=80,'Grade B'],['else if (mark >= 70)',m=>m>=70,'Grade C'],['else',()=>true,'Grade D/F']];
  const list = h('div',{style:{display:'grid',gap:'16px'}});
  const rows = conds.map(([c,,o])=>{ const st=h('span',{class:'badge'}); const row=h('div',{class:'flowstep',style:{display:'flex',alignItems:'center',gap:'30px',padding:'20px 32px'}},h('span',{class:'mono',style:{fontSize:'34px',flex:1},html:hlJava(c)}),h('span',{class:'mono',style:{fontSize:'30px',color:'#a1a1a6'}},'→ println("'+o+'")'),st); list.append(row); return {row,st}; });
  const out = h('div',{class:'big-readout',style:{fontSize:'40px'}});
  body.append(list, h('div',{class:'ctrls'},h('span',{class:'lbl'},'Console:'),out));
  function paint(){
    read.textContent=mark; let hit=-1;
    conds.forEach(([,f],i)=>{ const R=rows[i];
      if (hit>=0){ R.row.className='flowstep skip'; R.st.className='badge'; R.st.textContent='not checked'; return; }
      const v=f(mark); if(v) hit=i;
      R.row.className='flowstep'+(v?' on':''); R.st.className='badge '+(v?'ok':'err'); R.st.textContent = i===3?'runs':(v?'true':'false'); });
    out.textContent = conds[hit][2];
  }
  r.oninput=()=>{mark=+r.value;paint();}; paint();
};

W.switcher = (body) => {
  let day=3, brk=true;
  const days = [1,2,3,4].map(d=>pill('day = '+d,()=>{day=d;paint();},'mono'));
  const tb = pill('break: ON',()=>{brk=!brk;paint();});
  body.append(h('div',{class:'ctrls'},...days,h('span',{style:{width:'20px'}}),tb));
  const cases = [[1,'Sunday'],[2,'Monday'],[3,'Tuesday'],['default','Invalid day']];
  const wrap = h('div',{style:{display:'grid',gridTemplateColumns:'1.2fr .8fr',gap:'30px',flex:1}});
  const code = h('div',{class:'codebox',style:{padding:'22px 0'}}); const pre=h('pre',{style:{fontSize:'28px',margin:0}}); code.append(pre);
  const con = h('div',{class:'console'},h('h4',{},'Execution result'),h('div',{class:'out'}));
  wrap.append(code,con); body.append(wrap);
  function paint(){
    days.forEach((x,i)=>x.classList.toggle('on',i+1===day)); tb.innerHTML='break: '+(brk?'ON':'OFF'); tb.classList.toggle('danger',!brk);
    let lines=['switch (day) {'], hl=[]; let running=false; const out=[];
    const start = cases.findIndex(([c])=>c===day); const entry = start<0?3:start;
    cases.forEach(([c,o],i)=>{
      lines.push(c==='default'?'    default:':`    case ${c}:`);
      if (i===entry) running=true;
      lines.push(`        System.out.println("${o}");`); if(running){ hl.push(lines.length); out.push(o); }
      if (c!=='default' && brk){ lines.push('        break;'); if(running){ hl.push(lines.length); running=false; } }
    });
    lines.push('}');
    pre.innerHTML=''; lines.forEach((l,i)=>pre.append(h('span',{class:'ln'+(hl.includes(i+1)?' hl':''),html:hlJava(l)||' '})));
    con.querySelector('.out').textContent = out.join('\n');
  }
  paint();
};

W.looprace = (body) => {
  let start=5;
  const btns=[1,2,5].map(v=>pill('number = '+v,()=>{start=v;run();},'mono'));
  body.append(h('div',{class:'ctrls'},...btns));
  const grid=h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'30px',flex:1}});
  const mk = (title,src) => { const out=h('div',{class:'out'}); const cnt=h('span',{class:'badge ok'}); const box=h('div',{class:'console'},h('h4',{},title,h('span',{style:{flex:1}}),cnt),h('pre',{class:'mono',style:{fontSize:'26px',color:'#a1a1a6',margin:'0 0 14px',whiteSpace:'pre'},html:hlJava(src)}),out); grid.append(box); return {out,cnt}; };
  const A = mk('while — checks first','while (number < 3) {\n    print(number); number++;\n}');
  const D = mk('do-while — checks after','do {\n    print(number); number++;\n} while (number < 3);');
  body.append(grid);
  let token=0;
  async function run(){
    const my=++token; btns.forEach((x,i)=>x.classList.toggle('on',[1,2,5][i]===start));
    const sim = isDo => { const o=[]; let n=start; if(isDo){ do{ o.push('Number = '+n); n++; }while(n<3); } else { while(n<3){ o.push('Number = '+n); n++; } } return o; };
    const wa=sim(false), da=sim(true);
    A.out.textContent=''; D.out.textContent='';
    A.cnt.textContent='body ran '+wa.length+'×'; D.cnt.textContent='body ran '+da.length+'×';
    A.cnt.className='badge '+(wa.length?'ok':'err'); D.cnt.className='badge ok';
    for (let i=0;i<Math.max(wa.length,da.length);i++){ await sleep(450); if(my!==token) return; if(wa[i]) A.out.textContent+=wa[i]+'\n'; if(da[i]) D.out.textContent+=da[i]+'\n'; }
    if(!wa.length) A.out.innerHTML='<span class="muted">(condition false at the start — body never runs)</span>';
  }
  run();
};

W.arraybox = (body) => {
  let vals=[90,85,78,92];
  const read = h('div',{class:'big-readout',style:{fontSize:'48px',minHeight:'64px'}});
  const cells = h('div',{class:'cells',style:{marginTop:'20px'}});
  const ctr = h('div',{class:'ctrls'},
    ...[0,1,2,3,4].map(i=>pill(`marks[${i}]`,()=>access(i),'mono')),
    pill('marks[1] = 25',()=>{vals[1]=25;paint(1);read.innerHTML='<span style="color:#ffd60a">marks[1] = 25</span> — element updated by index';},'mono go'),
    pill('marks.length',()=>{read.innerHTML='marks.length = <b>'+vals.length+'</b>';},'mono'),
    pill('reset',()=>{vals=[90,85,78,92];paint();read.textContent='';}));
  body.append(ctr, cells, read, h('div',{class:'note'},'For an array of length ',h('b',{},'n'),', valid indexes are ',h('b',{},'0 … n − 1'),'. The first element is ',h('b',{},'marks[0]'),'.'));
  function paint(on){ cells.innerHTML=''; vals.forEach((v,i)=>{ const c=h('div',{class:'cell'+(i===on?' on':''),onclick:()=>access(i)},h('div',{class:'v'},String(v)),h('div',{class:'i'},'index '+i)); cells.append(c); }); }
  function access(i){ paint(i); if(i<vals.length) read.innerHTML=`marks[${i}] → <b style="color:#30d158">${vals[i]}</b>`; else { read.innerHTML=`marks[${i}] → <span style="color:#ff453a">invalid index — valid range is 0 to ${vals.length-1}</span>`; cells.classList.remove('shake'); void cells.offsetWidth; cells.classList.add('shake'); } }
  paint();
};

/* ====================== W03 ====================== */
W.blueprint = (body) => {
  const {box, svg} = stageBox(body, 600);
  const cls = h('div',{class:'objcard',style:{left:'40px',top:'60px',width:'420px',fontFamily:'var(--font)',borderColor:'var(--acc)'}},
    h('h5',{},'StudentProfile class'), h('div',{class:'lbl'},'Defines:'),
    h('div',{class:'mono',style:{fontSize:'28px',margin:'8px 0 14px'}},'name\ngpa\nactive'.split('\n').map(x=>h('div',{},'• '+x))),
    h('div',{class:'mono',style:{fontSize:'28px'}},['registerCourse()','updateGpa()'].map(x=>h('div',{},'• '+x))));
  box.append(cls);
  const data = [['student1','“Ahmad”','80','true'],['student2','“Sara”','70','false'],['student3','null','0','false']];
  let n=0; const made=[];
  const btn = pill('new StudentProfile()',()=>make(),'go mono');
  const tag = h('div',{class:'note',style:{position:'absolute',right:'40px',bottom:'30px',color:'#30d158',fontWeight:700}},'');
  box.append(tag);
  body.insertBefore(h('div',{class:'ctrls'},btn,pill('reset',()=>reset())), box);
  function make(instant){
    if (n>=3) return;
    const [nm,name,gpa,act]=data[n]; const x=580+n*360, y=150;
    const o=h('div',{class:'objcard pop',style:{left:x+'px',top:y+'px',width:'330px'}},h('h5',{},nm),
      h('div',{class:'f'},'name = ',h('b',{},name)),h('div',{class:'f'},'gpa = ',h('b',{},gpa)),h('div',{class:'f'},'active = ',h('b',{},act)));
    if(n===2) o.append(h('div',{class:'note',style:{fontSize:'22px',fontFamily:'var(--font)'}},'fields not assigned yet → default values'));
    box.append(o); made.push(o, arrow(svg,470,300,x+165,y-8,{color:'#ffd60a',mark:'ahA',curve:90+n*40}));
    n++; tag.textContent = n>=2?'Same design → different object state':'';
  }
  function reset(){ made.forEach(x=>x.remove()); made.length=0; n=0; tag.textContent=''; }
  return [()=>make(),()=>make()];
};

W.statetime = (body) => {
  const times=[['Morning',1200],['Afternoon',5200],['Evening',9100]];
  const row=h('div',{style:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'40px',marginTop:'30px'}});
  const cards=times.map(([t,v])=>{ const c=h('div',{class:'flowstep',style:{textAlign:'center',padding:'44px'}},h('span',{class:'n'},t.toUpperCase()),h('div',{class:'mono',style:{fontSize:'38px'}},'completedCredits'),h('div',{class:'big-readout',style:{fontSize:'84px',fontWeight:800}},'= '+v)); row.append(c); return c; });
  const obj=h('div',{class:'objcard',style:{position:'relative',margin:'0 auto',width:'760px',textAlign:'center'}},h('h5',{},'StudentProgress object  (the same object throughout)'),h('div',{class:'f',style:{fontSize:'40px'}},'completedCredits = ',h('b',{},'0')));
  body.append(obj,row);
  let i=-1; const val=obj.querySelector('b');
  const go=k=>{ i=k; cards.forEach((c,j)=>c.classList.toggle('on',j===k)); val.textContent=times[k][1]; obj.classList.remove('pop'); void obj.offsetWidth; obj.classList.add('pop'); };
  cards.forEach((c,k)=>c.onclick=()=>go(k));
  return times.map((_,k)=>()=>go(k));
};

W.reference = (body) => {
  const {box, svg} = stageBox(body, 520);
  const ref = h('div',{class:'objcard',style:{left:'60px',top:'170px',width:'360px',fontFamily:'var(--font)',textAlign:'center'}},h('div',{class:'lbl'},'Reference variable'),h('div',{style:{fontSize:'46px',fontWeight:800,color:'var(--acc)'}},'enrollment1'),h('div',{class:'mono note',style:{fontSize:'24px'}},'(not yet assigned)'));
  const obj = h('div',{class:'objcard',style:{left:'760px',top:'110px',width:'820px',opacity:0,transform:'scale(.8)'}},h('h5',{},'CourseEnrollment object'),
    h('div',{class:'f'},'courseName = ',h('b',{},'null')),h('div',{class:'f'},'studentId = ',h('b',{},'0')),h('div',{class:'f'},'creditHours = ',h('b',{},'0.0')));
  const line = h('div',{class:'mono',style:{position:'absolute',left:'60px',top:'30px',fontSize:'32px'}});
  box.append(ref,obj,line);
  let arr=null;
  const steps=[
    ()=>{ line.innerHTML=hlJava('CourseEnrollment enrollment1;')+'  <span class="note">// declares a reference</span>'; },
    ()=>{ line.innerHTML=hlJava('enrollment1 = new CourseEnrollment();')+'  <span class="note">// creates the object</span>'; obj.style.opacity=1; obj.style.transform='none'; ref.querySelector('.note').textContent='holds a reference'; arr=arrow(svg,430,260,750,260,{color:'#ffd60a',mark:'ahA',width:6}); },
    ()=>{ line.innerHTML=hlJava('enrollment1.courseName = "Object Oriented Programming";'); const b=obj.querySelectorAll('b'); b[0].textContent='"Object Oriented Programming"'; b[1].textContent='12'; b[2].textContent='4.5'; obj.classList.add('pop'); }
  ];
  return steps;
};

W.anatomy = (body) => {
  const parts=[['public','Access specifier','for example public or private — who may call it.'],['double','Return type','the type of result returned, or void.'],['calculateFare','Method name','normally a verb or actionable phrase, e.g. setName().'],['(int z)','Parameters','values received by the method.'],['{ … }','Method body','statements that implement the behavior.']];
  const line=h('div',{style:{display:'flex',gap:'22px',justifyContent:'center',marginTop:'40px',flexWrap:'wrap'}});
  const info=h('div',{class:'panel',style:{marginTop:'40px',minHeight:'190px'}},h('h4',{},'Tap a part'),h('p',{},'Example from the slide: public double calculateFare(int z)'));
  const segs=parts.map((p,i)=>{ const s=h('button',{class:'flowstep mono',style:{fontSize:'52px',padding:'26px 34px'},onclick:()=>pick(i)},p[0]); line.append(s); return s; });
  function pick(i){ segs.forEach((s,j)=>s.classList.toggle('on',j===i)); info.innerHTML=`<h4>${esc(parts[i][1])}</h4><p><b>${esc(parts[i][0])}</b> — ${esc(parts[i][2])}</p>`; }
  body.append(line,info);
  return parts.map((_,i)=>()=>pick(i));
};

W.encap = (body) => {
  let bal=0;
  const {box, svg} = stageBox(body, 520);
  const obj=h('div',{class:'objcard',style:{left:'560px',top:'30px',width:'620px',height:'460px',fontFamily:'var(--font)'}},h('h5',{style:{textAlign:'center'}},'StudentAccount object'));
  const priv=h('div',{class:'flowstep',style:{borderColor:'#ff453a',background:'rgba(255,69,58,.12)',textAlign:'center',margin:'20px 30px'}},h('div',{class:'mono',style:{color:'#ff6961'}},'🔒 private tuitionBalance'),h('div',{class:'big-readout',style:{fontSize:'56px'}},'0.0'));
  const pub=h('div',{class:'flowstep',style:{borderColor:'#30d158',background:'rgba(48,209,88,.12)',textAlign:'center',margin:'20px 30px'}},h('div',{class:'mono',style:{color:'#30d158'}},'public addPayment(amount)'),h('div',{class:'note',style:{fontSize:'24px'}},'validates: amount > 0'));
  obj.append(priv,pub);
  const outside=h('div',{style:{position:'absolute',left:'40px',top:'180px',width:'420px'}},h('div',{style:{fontSize:'38px',fontWeight:800,color:'var(--acc)'}},'Outside code'),h('div',{class:'note'},'e.g. main() in Demo'));
  const msg=h('div',{class:'note',style:{position:'absolute',left:'1210px',top:'160px',width:'400px'}});
  box.append(obj,outside,msg);
  let a1=null;
  const show=()=>{ priv.querySelector('.big-readout').textContent=bal.toFixed(1); };
  function attempt(kind){
    if(a1) a1.remove();
    if (kind==='direct'){ a1=arrow(svg,460,250,880,150,{color:'#ff453a',mark:'ahR',dash:'14 10',width:5}); priv.classList.remove('shake'); void priv.offsetWidth; priv.classList.add('shake'); msg.innerHTML='<span class="badge err">COMPILE ERROR</span><br><span class="mono" style="font-size:22px">tuitionBalance has private access in StudentAccount</span>'; }
    else { a1=arrow(svg,460,260,880,390,{color:'#30d158',mark:'ahG',width:5});
      if (kind>0){ bal+=kind; show(); msg.innerHTML=`<span class="badge ok">ACCEPTED</span><br>addPayment(${kind}) → balance updated`; }
      else { msg.innerHTML=`<span class="badge warn">IGNORED</span><br>addPayment(${kind}) — validation rejects amount ≤ 0, state stays valid`; } }
  }
  body.insertBefore(h('div',{class:'ctrls'},pill('account.tuitionBalance = -500;',()=>attempt('direct'),'mono danger'),pill('account.addPayment(25);',()=>attempt(25),'mono go'),pill('account.addPayment(-50);',()=>attempt(-50),'mono')),box);
  return [()=>attempt('direct'),()=>attempt(25)];
};

W.thisdemo = (body) => {
  let useThis=false;
  const t1=pill('yearLevel = yearLevel;',()=>{useThis=false;paint();},'mono'), t2=pill('this.yearLevel = yearLevel;',()=>{useThis=true;paint();},'mono');
  const run=pill('▶ f.setYearLevel(3); println(f.yearLevel)',()=>go(),'go mono');
  body.append(h('div',{class:'ctrls'},t1,t2,run));
  const {box, svg} = stageBox(body, 470);
  const param=h('div',{class:'objcard',style:{left:'60px',top:'150px',width:'460px'}},h('h5',{},'parameter (local)'),h('div',{class:'f',style:{fontSize:'36px'}},'yearLevel = ',h('b',{},'3')));
  const field=h('div',{class:'objcard',style:{left:'1040px',top:'150px',width:'540px'}},h('h5',{},'Student object f  (field)'),h('div',{class:'f',style:{fontSize:'36px'}},'this.yearLevel = ',h('b',{},'0')));
  const out=h('div',{class:'big-readout',style:{position:'absolute',left:'60px',bottom:'30px'}});
  box.append(param,field,out);
  let arr=null;
  function paint(){ t1.classList.toggle('on',!useThis); t2.classList.toggle('on',useThis); if(arr) arr.remove(); arr=null; field.querySelector('b').textContent='0'; out.textContent=''; }
  async function go(){
    paint(); await sleep(150);
    if (useThis){ arr=arrow(svg,530,240,1030,240,{color:'#30d158',mark:'ahG',width:6}); await sleep(500); field.querySelector('b').textContent='3'; field.classList.remove('pop'); void field.offsetWidth; field.classList.add('pop'); out.innerHTML='Console: <b style="color:#30d158">3</b> — the field was updated'; }
    else { arr=svgEl('path',{d:'M300,140 C300,40 480,40 480,140',fill:'none',stroke:'#ff453a','stroke-width':6,'marker-end':'url(#ahR)'}); svg.append(arr); await sleep(500); out.innerHTML='Console: <b style="color:#ff453a">0</b> — the parameter was assigned to itself; the field kept its default'; }
  }
  paint();
  return [()=>{useThis=false;go();},()=>{useThis=true;go();}];
};

/* ====================== W04 ====================== */
W.ctorflow = (body) => {
  const steps=[['1','new requests a Student object','Memory is reserved; fields start at defaults (id = 0, name = null).'],['2','Student(...) constructor runs','Immediately, as part of creating the object — assigns 101 and "Maha".'],['3','s refers to the new, initialized object','The reference now points to the object with values (101, "Maha").']];
  const row=h('div',{style:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'34px',marginTop:'10px'}});
  const cards=steps.map(([n,t,d])=>{ const c=h('div',{class:'flowstep'},h('span',{class:'n'},'STEP '+n),h('div',{style:{fontSize:'36px',fontWeight:800,marginBottom:'10px'}},t),h('div',{class:'note'},d)); row.append(c); return c; });
  const obj=h('div',{class:'objcard',style:{position:'relative',width:'640px',margin:'40px auto 0'}},h('h5',{},'Student object'),h('div',{class:'f'},'id = ',h('b',{},'—')),h('div',{class:'f'},'name = ',h('b',{},'—')),h('div',{class:'f',style:{fontFamily:'var(--font)',color:'#a1a1a6',fontSize:'24px'}},'s → ',h('span',{},'(no object yet)')));
  body.append(row,obj);
  const b=obj.querySelectorAll('b'), s=obj.querySelector('span');
  const go=k=>{ cards.forEach((c,j)=>c.classList.toggle('on',j===k));
    if(k===0){ b[0].textContent='0'; b[1].textContent='null'; s.textContent='(not assigned yet)'; }
    if(k===1){ b[0].textContent='101'; b[1].textContent='"Maha"'; }
    if(k===2){ s.textContent='points to this object ✓'; s.style.color='#30d158'; }
    obj.classList.remove('pop'); void obj.offsetWidth; obj.classList.add('pop'); };
  return [0,1,2].map(k=>()=>go(k));
};

W.overload = (body) => {
  const sigs=[['double calculateGrade(double exam)','return exam;'],['void calculateGrade(String examName)','System.out.println(examName);'],['double calculateGrade(double coursework, double exam)','return coursework * 0.4 + exam * 0.6;']];
  const calls=[['g.calculateGrade("OOP");',1,'OOP','String argument → the String version'],['println(g.calculateGrade(78));',0,'78.0','one numeric argument → (double exam); int 78 is widened to double'],['println(g.calculateGrade(80, 70));',2,'74.0','two arguments → (double, double): 80×0.4 + 70×0.6']];
  const list=h('div',{style:{display:'grid',gap:'12px'}});
  const cards=sigs.map(([s,b])=>{ const c=h('div',{class:'flowstep',style:{padding:'14px 30px'}},h('div',{class:'mono',style:{fontSize:'32px'},html:hlJava(s)}),h('div',{class:'mono',style:{fontSize:'26px',color:'#a1a1a6'},html:hlJava('    '+b)})); list.append(c); return c; });
  const res=h('div',{class:'panel',style:{minHeight:'120px'}},h('h4',{},'Compiler decision'),h('p',{},'Pick a call above.'));
  const btns=calls.map((c,i)=>pill(esc(c[0]),()=>pick(i),'mono'));
  const bad=pill('add: int calculateGrade(double exam)',()=>{ btns.forEach(x=>x.classList.remove('on')); cards.forEach(c=>c.classList.remove('on')); res.innerHTML='<h4>Compile error</h4><p><span class="badge err">REJECTED</span> <span class="mono" style="font-size:26px">method calculateGrade(double) is already defined in class GradeTool</span><br><span class="note">The return type alone cannot distinguish overloaded methods.</span></p>'; },'mono danger');
  body.append(h('div',{class:'ctrls'},...btns),list,h('div',{class:'ctrls'},bad),res);
  function pick(i){ btns.forEach((x,j)=>x.classList.toggle('on',i===j)); cards.forEach((c,j)=>c.classList.toggle('on',j===calls[i][1])); res.innerHTML=`<h4>Compiler decision</h4><p>${esc(calls[i][3])} &nbsp;→ output <b class="mono">${calls[i][2]}</b></p>`; }
  return [0,1,2].map(i=>()=>pick(i));
};

W.staticdemo = (body) => {
  const people=[[111,'Ahmad'],[222,'Sara'],[333,'Ali']];
  const {box, svg} = stageBox(body, 560);
  const shared=h('div',{class:'objcard',style:{left:'520px',top:'26px',width:'600px',textAlign:'center',borderColor:'var(--acc)'}},h('h5',{},'static — one copy for the class'),h('div',{class:'f',style:{fontSize:'42px'}},'Student.totalStudents = ',h('b',{},'0')));
  box.append(shared);
  let n=0; const made=[];
  const btn=pill('new Student(…)',()=>add(),'go mono');
  body.insertBefore(h('div',{class:'ctrls'},btn,pill('reset',()=>reset())),box);
  function add(){
    if(n>=3) return; const [id,name]=people[n]; const x=90+n*520;
    const o=h('div',{class:'objcard pop',style:{left:x+'px',top:'330px',width:'420px'}},h('h5',{},'Student '+'ABC'[n]),h('div',{class:'f'},'id = ',h('b',{},String(id))),h('div',{class:'f'},'name = ',h('b',{},`“${name}”`)));
    box.append(o); made.push(o, arrow(svg,x+210,325,820,165,{color:'#ffd60a',mark:'ahA',dash:'10 10'}));
    n++; const b=shared.querySelector('b'); b.textContent=n; shared.classList.remove('pop'); void shared.offsetWidth; shared.classList.add('pop');
  }
  function reset(){ made.forEach(x=>x.remove()); made.length=0; n=0; shared.querySelector('b').textContent='0'; }
  return [add,add,add];
};

W.gcdemo = (body) => {
  const {box, svg} = stageBox(body, 520);
  const s=h('div',{class:'objcard',style:{left:'60px',top:'90px',width:'300px',textAlign:'center'}},h('h5',{},'reference s'));
  const t=h('div',{class:'objcard',style:{left:'60px',top:'300px',width:'300px',textAlign:'center',opacity:0}},h('h5',{},'reference t'));
  const obj=h('div',{class:'objcard',style:{left:'820px',top:'170px',width:'520px'}},h('h5',{},'Student object'),h('div',{class:'f'},'name = ',h('b',{},'"Maha"')));
  const status=h('div',{style:{position:'absolute',left:'820px',top:'380px',width:'760px'}});
  box.append(s,t,obj,status);
  let aS=null,aT=null,hasT=false,sNull=false;
  function paint(){
    if(aS) aS.remove(); if(aT) aT.remove(); aS=aT=null;
    if(!sNull) aS=arrow(svg,370,140,810,230,{color:'#ffd60a',mark:'ahA',width:6});
    t.style.opacity=hasT?1:0; if(hasT) aT=arrow(svg,370,350,810,260,{color:'#ffd60a',mark:'ahA',width:6});
    s.querySelector('h5').textContent = sNull?'s = null':'reference s';
    const reachable = !sNull || hasT;
    obj.classList.toggle('ghost',!reachable);
    status.innerHTML = reachable ? '<span class="badge ok">REACHABLE</span> <span class="note">at least one live reference</span>' : '<span class="badge warn">ELIGIBLE FOR GC</span> <span class="note">no live reference — collected whenever the JVM decides</span>';
  }
  body.insertBefore(h('div',{class:'ctrls'},
    pill('Student t = s;',()=>{ if(!sNull){hasT=true;paint();} },'mono'),
    pill('s = null;',()=>{sNull=true;paint();},'mono danger'),
    pill('System.gc();',()=>{ status.innerHTML += '<div class="note" style="margin-top:10px">System.gc() only <b>asks</b> the JVM to consider collecting — it is not required to collect immediately.</div>'; },'mono'),
    pill('reset',()=>{hasT=false;sNull=false;paint();})),box);
  paint();
  return [()=>{sNull=true;paint();}];
};

/* ====================== W05 ====================== */
W.unitree = (body) => {
  const {box, svg} = stageBox(body, 600);
  const node=(x,y,w,title,sub)=>{ const n=h('div',{class:'objcard',style:{left:x+'px',top:y+'px',width:w+'px',fontFamily:'var(--font)',textAlign:'center',cursor:'pointer'}},h('h5',{},title),h('div',{class:'note',style:{fontSize:'25px'}},sub)); box.append(n); return n; };
  const P=node(560,20,520,'Person class','name • email • showInfo()');
  const S=node(140,330,480,'Student class','adds: studentId, gpa');
  const L=node(1020,330,480,'Lecturer class','adds: department');
  arrow(svg,750,190,380,320,{color:'#30d158',mark:'ahG'}); arrow(svg,890,190,1260,320,{color:'#30d158',mark:'ahG'});
  const info=h('div',{class:'note',style:{position:'absolute',left:'40px',bottom:'20px',right:'40px',textAlign:'center'}},'Tap a class.');
  box.append(info,
    h('div',{class:'note',style:{position:'absolute',left:'40px',top:'30px',width:'470px',fontSize:'24px'}},h('b',{},'Superclass'),' — the existing, more general class. Synonyms: base class, parent class.'),
    h('div',{class:'note',style:{position:'absolute',right:'40px',top:'30px',width:'470px',fontSize:'24px'}},h('b',{},'Subclass'),' — the new, more specialized class. Synonyms: derived class, child class.'));
  const sel=(n,html)=>{ [P,S,L].forEach(x=>x.style.borderColor=''); n.style.borderColor='var(--acc)'; info.innerHTML=html; };
  P.onclick=()=>sel(P,'<b>Person</b> holds what every university person shares: name, email, showInfo().');
  S.onclick=()=>sel(S,'<b>Student</b> = inherited <span class="mono">name, email, showInfo()</span> + its own <span class="mono">studentId, gpa</span> — a Student <b>is a</b> Person.');
  L.onclick=()=>sel(L,'<b>Lecturer</b> = inherited <span class="mono">name, email, showInfo()</span> + its own <span class="mono">department</span> — a Lecturer <b>is a</b> Person.');
  return [()=>S.onclick(),()=>L.onclick()];
};

W.inhtypes = (body) => {
  const H=560; let cur='single';
  const tabs={single:'Single',multi:'Multilevel',hier:'Hierarchical',multiple:'Multiple (classes) ✗'};
  const bt=Object.entries(tabs).map(([k,v])=>pill(v,()=>draw(k),k==='multiple'?'danger':''));
  body.append(h('div',{class:'ctrls'},...bt));
  const {box, svg} = stageBox(body, H);
  const cap=h('div',{class:'note',style:{position:'absolute',left:'40px',bottom:'24px',right:'40px'}});
  box.append(cap);
  let els=[];
  const n=(x,y,t)=>{ const e=h('div',{class:'node pop',style:{left:x+'px',top:y+'px',fontSize:'32px'}},t); box.append(e); els.push(e); return e; };
  const a=(x1,y1,x2,y2,c)=>{ els.push(arrow(svg,x1,y1,x2,y2,c||{color:'#30d158',mark:'ahG'})); };
  function draw(k){
    cur=k; els.forEach(e=>e.remove()); els=[]; bt.forEach((b,i)=>b.classList.toggle('on',Object.keys(tabs)[i]===k));
    if(k==='single'){ n(820,90,'Person'); n(820,330,'Student'); a(820,295,820,130); cap.innerHTML='<b>Single</b>: one subclass directly extends one superclass — <span class="mono">class Student extends Person</span>. Arrows point to the superclass.'; }
    if(k==='multi'){ n(820,60,'Person'); n(820,220,'Student'); n(820,380,'PostgraduateStudent'); a(820,190,820,95); a(820,350,820,255); cap.innerHTML='<b>Multilevel</b>: a subclass becomes a superclass for another — <span class="mono">Person → Student → PostgraduateStudent</span>.'; }
    if(k==='hier'){ n(820,90,'Person'); n(450,340,'Student'); n(1190,340,'Lecturer'); a(480,305,780,125); a(1160,305,860,125); cap.innerHTML='<b>Hierarchical</b>: multiple subclasses extend the same superclass — Student and Lecturer both extend Person.'; }
    if(k==='multiple'){ n(480,90,'ClassA'); n(1160,90,'ClassB'); const c=n(820,340,'ClassC'); c.classList.add('err'); a(760,305,520,125,{color:'#ff453a',mark:'ahR',dash:'12 10'}); a(880,305,1120,125,{color:'#ff453a',mark:'ahR',dash:'12 10'});
      cap.innerHTML='<span class="badge err">NOT ALLOWED</span> <span class="mono">class ClassC extends ClassA, ClassB</span> — a Java class can directly extend only one class. An <b>interface</b> can extend several interfaces (W06).'; }
  }
  draw('single');
  return [()=>draw('multi'),()=>draw('hier'),()=>draw('multiple')];
};

W.ctorchain = (body) => {
  const stackCol=h('div',{style:{display:'flex',flexDirection:'column-reverse',gap:'14px',justifyContent:'flex-start',minHeight:'430px'}});
  const con=h('div',{class:'console'},h('h4',{},'Console'),h('div',{class:'out'}));
  const grid=h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'40px',flex:1}},h('div',{},h('div',{class:'lbl',style:{marginBottom:'14px'}},'Call stack (top = running now)'),stackCol),con);
  body.append(h('div',{class:'ctrls'},pill('▶ new Student()',()=>play(),'go mono'),pill('reset',()=>reset())),grid);
  const seq=[['push','main()'],['push','Student()  → implicit super()'],['push','Person()'],['out','Person constructor'],['pop'],['out','Student constructor'],['pop'],['done']];
  let i=0, frames=[], token=0;
  function reset(){ token++; i=0; frames=[]; stackCol.innerHTML=''; con.querySelector('.out').textContent=''; }
  function stepOnce(){
    if(i>=seq.length) return; const [k,v]=seq[i++];
    if(k==='push'){ const f=h('div',{class:'flowstep on pop mono',style:{fontSize:'32px',padding:'22px 30px'}},v); frames.forEach(x=>x.classList.remove('on')); frames.push(f); stackCol.append(f); }
    if(k==='pop'){ const f=frames.pop(); f.style.opacity=0; setTimeout(()=>f.remove(),400); if(frames.length) frames[frames.length-1].classList.add('on'); }
    if(k==='out'){ con.querySelector('.out').textContent += v+'\n'; }
    if(k==='done'){ con.querySelector('.out').textContent += '\n✓ object fully constructed'; }
  }
  async function play(){ reset(); const my=token; while(i<seq.length){ stepOnce(); await sleep(700); if(my!==token) return; } }
  return seq.map(()=>()=>stepOnce());
};

W.finallock = (body) => {
  const tries=[
    ['class DepartmentPolicy extends UniversityPolicy { }',false,'cannot inherit from final UniversityPolicy','A final class cannot be extended.'],
    ['UniversityPolicy p = new UniversityPolicy();',true,'compiles — prints “Academic integrity policy” when showPolicy() is called','A final class can still be instantiated normally.'],
    ['@Override void showUniversity() { … }   // in PostgraduateStudent',false,'showUniversity() in PostgraduateStudent cannot override showUniversity() in Student — overridden method is final','A final method cannot be overridden.'],
    ['p.showUniversity();   // p is a PostgraduateStudent',true,'compiles — prints “National University”','A final method is still inherited and can be used.']];
  const list=h('div',{style:{display:'grid',gap:'14px'}});
  const rows=tries.map(([src,ok,msg,why])=>{ const res=h('div',{style:{marginTop:'8px',display:'none'}}); const r=h('div',{class:'flowstep',style:{padding:'14px 26px',cursor:'pointer'}},h('div',{class:'mono',style:{fontSize:'27px'},html:hlJava(src)}),res);
    r.onclick=()=>{ res.style.display='block'; res.innerHTML=`<span class="badge ${ok?'ok':'err'}">${ok?'COMPILES':'COMPILE ERROR'}</span> <span class="mono" style="font-size:22px">${esc(msg)}</span> <span class="note" style="font-size:24px">— ${esc(why)}</span>`; r.classList.add('on'); if(!ok){ r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); } };
    list.append(r); return r; });
  body.append(list);
  return rows.map(r=>()=>r.onclick());
};

W.dispatch = (body) => {
  const impls=[['UniversityMember','General portal'],['Student','Student portal'],['Lecturer','Lecturer portal']];
  const grid=h('div',{style:{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'28px'}});
  const cards=impls.map(([c,o],i)=>{ const x=h('div',{class:'flowstep'},h('span',{class:'n'},i?'@Override':'inherited version'),h('div',{style:{fontSize:'36px',fontWeight:800}},c),h('div',{class:'mono',style:{fontSize:'26px',color:'#a1a1a6',marginTop:'10px'},html:hlJava(`void accessPortal() {\n  println("${o}");\n}`).replace(/\n/g,'<br>')})); grid.append(x); return x; });
  const out=h('div',{class:'panel'},h('h4',{},'Call'),h('p',{class:'mono'},'—'));
  const btns=impls.map(([c],i)=>pill(`new ${c}().accessPortal()`,()=>go(i),'mono'));
  body.append(h('div',{class:'ctrls'},...btns),grid,out);
  function go(i){ btns.forEach((b,j)=>b.classList.toggle('on',i===j)); cards.forEach((c,j)=>c.classList.toggle('on',i===j)); out.innerHTML=`<h4>Runs the ${esc(impls[i][0])} version</h4><p class="mono">→ ${esc(impls[i][1])}</p>`; }
  return [()=>go(1),()=>go(2),()=>go(0)];
};

/* ====================== W06 ====================== */
W.pkgtree = (body) => {
  const pk={students:['Student','StudentAccount'],courses:['Course','CourseSection'],services:['Registration','Payment']};
  const {box, svg} = stageBox(body, 400);
  const root=h('div',{class:'node',style:{left:'820px',top:'50px',fontSize:'34px'}},'university');
  box.append(root);
  const info=h('div',{class:'panel',style:{minHeight:'150px'}},h('h4',{},'Fully qualified name'),h('p',{class:'mono'},'Tap a class below.'));
  const all=[];
  Object.entries(pk).forEach(([p,cls],i)=>{
    const x=300+i*520; const pn=h('div',{class:'node',style:{left:x+'px',top:'170px',fontSize:'30px'}},p); box.append(pn); arrow(svg,820,85,x,140,{color:'#5e5ce6'});
    cls.forEach((c,j)=>{ const cn=h('div',{class:'node',style:{left:(x-120+j*240)+'px',top:'320px',fontSize:'26px',fontFamily:'var(--mono)'}},c); box.append(cn); arrow(svg,x,205,x-120+j*240,290,{color:'#3a3a3c'}); all.push(cn);
      cn.onclick=()=>{ all.forEach(n=>n.classList.remove('on')); cn.classList.add('on'); info.innerHTML=`<h4>university.${p}.${c}</h4><p class="mono" style="font-size:28px;line-height:1.6">${hlJava(`package university.${p};`)}<br>${hlJava(`import university.${p}.${c};`)}  <span class="note">// one type</span><br>${hlJava(`import university.${p}.*;`)}  <span class="note">// all accessible types in the package</span><br><span class="note">folder: university/${p}/${c}.java</span></p>`; }; });
  });
  body.append(info);
  return [()=>all[0].onclick(),()=>all[3].onclick()];
};

W.contract = (body) => {
  const {box, svg} = stageBox(body, 380);
  const top=h('div',{class:'objcard',style:{left:'560px',top:'8px',width:'520px',textAlign:'center',borderColor:'#ffd60a'}},h('h5',{},'interface Payable'),h('div',{class:'mono'},'pay(double amount)'));
  box.append(top);
  const impl=[['StudentAccount','pays tuition'],['LibraryAccount','pays fines'],['EventAccount','pays fees']];
  const cards=impl.map(([c,d],i)=>{ const x=80+i*520; const k=h('div',{class:'objcard',style:{left:x+'px',top:'206px',width:'440px',textAlign:'center',fontFamily:'var(--font)',padding:'16px 24px'}},h('h5',{},c),h('div',{class:'note',style:{fontSize:'24px'}},'implements Payable'),h('div',{class:'mono',style:{color:'#30d158',marginTop:'4px'}},d)); box.append(k); arrow(svg,x+220,202,820,122,{color:'#ffd60a',mark:'ahA',dash:'12 10'}); return k; });
  const out=h('div',{class:'panel',style:{padding:'20px 30px'}},h('h4',{},'Polymorphic call through the interface type'),h('p',{class:'mono',style:{fontSize:'28px'}},'Payable p = …;  p.pay(100);  — pick an implementation above'));
  body.insertBefore(h('div',{class:'ctrls'},...impl.map(([c,d],i)=>pill(`Payable p = new ${c}();`,()=>{ cards.forEach((k,j)=>k.style.borderColor=j===i?'#30d158':''); out.innerHTML=`<h4>p.pay(100)</h4><p style="font-size:28px">Same call, <b>${esc(c)}</b>’s implementation runs → ${esc(d)}. <span class="note" style="font-size:22px">(Illustration: the slide shows the contract, not code.)</span></p>`; },'mono'))),box);
  body.append(out);
};

/* ====================== W07 ====================== */
W.excflow = (body) => {
  let idx=3;
  const blocks=[['try','int[] marks = {75, 88};\nSystem.out.println(marks[index]);'],['catch (ArrayIndexOutOfBoundsException e)','System.out.println("Invalid array index");'],['finally','System.out.println("Finally executed");'],['after the block','System.out.println("After the block");']];
  const row=h('div',{style:{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'22px'}});
  const cards=blocks.map(([t,c])=>{ const x=h('div',{class:'flowstep',style:{padding:'24px',minWidth:0}},h('span',{class:'n mono',style:{fontSize:'20px',overflowWrap:'anywhere'}},t),h('pre',{class:'mono',style:{fontSize:'21px',margin:0,whiteSpace:'pre-wrap',color:'#d2d2d7'},html:hlJava(c)})); row.append(x); return x; });
  const con=h('div',{class:'console',style:{minHeight:'200px'}},h('h4',{},'Expected output'),h('div',{class:'out'}));
  const btns=[0,1,3].map(i=>pill(`index = ${i}`,()=>{idx=i;run();},'mono'));
  body.append(h('div',{class:'ctrls'},...btns,h('span',{class:'note'},'(valid indexes: 0 and 1)')),row,con);
  let token=0;
  async function run(){
    const my=++token; btns.forEach((b,j)=>b.classList.toggle('on',[0,1,3][j]===idx));
    cards.forEach(c=>{c.classList.remove('on','skip');}); const out=con.querySelector('.out'); out.textContent='';
    const bad = idx>1; const path = bad?[0,1,2,3]:[0,2,3];
    const prints = bad?['Invalid array index','Finally executed','After the block']:[String([75,88][idx]),'Finally executed','After the block'];
    if(!bad) cards[1].classList.add('skip');
    for (let k=0;k<path.length;k++){
      await sleep(600); if(my!==token) return;
      cards.forEach(c=>c.classList.remove('on')); cards[path[k]].classList.add('on');
      if (path[k]===0 && bad){ out.innerHTML='<span style="color:#ff453a">→ marks['+idx+'] throws ArrayIndexOutOfBoundsException</span>\n'; continue; }
      out.innerHTML += esc(prints.shift())+'\n';
    }
  }
  run();
  return [()=>{idx=0;run();},()=>{idx=3;run();}];
};

W.exctree = (body) => {
  const {box, svg} = stageBox(body, 570);
  const info=h('div',{class:'panel',style:{minHeight:'86px',padding:'16px 28px'}},h('p',{style:{fontSize:'28px'}},'Tap a class. Arrows point to the parent (direct or indirect). Yellow = checked · Orange = unchecked · Red = Error.'));
  const N={}; const cat={};
  const add=(id,x,y,kind,desc)=>{ const n=h('div',{class:'node '+(kind||''),style:{left:x+'px',top:y+'px',fontSize:'23px',padding:'12px 18px',fontFamily:'var(--mono)'}},id); box.append(n); N[id]={n,x,y}; cat[id]=desc; n.onclick=()=>{ Object.values(N).forEach(o=>o.n.classList.remove('on')); n.classList.add('on'); info.innerHTML=`<p><b class="mono">${id}</b> — ${desc}</p>`; }; };
  const ln=(a,b)=>arrow(svg,N[b].x,N[b].y-26,N[a].x,N[a].y+26,{color:'#48484a'});
  add('Throwable',820,40,'','the common parent of Exception and Error (W07 · p.8).');
  add('Exception',520,150,'chk','checked unless it is a RuntimeException subclass.');
  add('Error',1260,150,'err','serious conditions — not normally handled by applications (W07 · p.8).');
  add('IOException',150,270,'chk','<span class="badge warn">CHECKED</span> the compiler requires handling or declaration (W07 · p.8, p.14).');
  add('SQLException',430,270,'chk','<span class="badge warn">CHECKED</span> example given on W07 · p.8.');
  add('RuntimeException',820,270,'unc','parent of all <b>unchecked</b> exceptions (W07 · p.8).');
  add('OutOfMemoryError',1150,270,'err','<span class="badge err">ERROR</span> example of a serious condition (W07 · p.8).');
  add('StackOverflowError',1470,270,'err','<span class="badge err">ERROR</span> example of a serious condition (W07 · p.8).');
  add('ArithmeticException',230,400,'unc','<span class="badge" style="background:rgba(255,159,10,.2);color:#ff9f0a">UNCHECKED</span> illegal arithmetic, e.g. integer division by zero (W07 · p.10).');
  add('NullPointerException',620,400,'unc','<span class="badge" style="background:rgba(255,159,10,.2);color:#ff9f0a">UNCHECKED</span> use of null where an object is required (W07 · p.10).');
  add('IllegalArgumentException',1010,400,'unc','<span class="badge" style="background:rgba(255,159,10,.2);color:#ff9f0a">UNCHECKED</span> invalid method argument (W07 · p.10).');
  add('IndexOutOfBoundsException',1420,400,'unc','<span class="badge" style="background:rgba(255,159,10,.2);color:#ff9f0a">UNCHECKED</span> parent of ArrayIndexOutOfBoundsException (Java SE API).');
  add('NumberFormatException',1010,530,'unc','<span class="badge" style="background:rgba(255,159,10,.2);color:#ff9f0a">UNCHECKED</span> invalid numeric text; a subclass of IllegalArgumentException (W07 · p.10; Java SE API).');
  add('ArrayIndexOutOfBoundsException',1420,530,'unc','<span class="badge" style="background:rgba(255,159,10,.2);color:#ff9f0a">UNCHECKED</span> invalid array index (W07 · p.10).');
  [['Throwable','Exception'],['Throwable','Error'],['Exception','IOException'],['Exception','SQLException'],['Exception','RuntimeException'],['Error','OutOfMemoryError'],['Error','StackOverflowError'],['RuntimeException','ArithmeticException'],['RuntimeException','NullPointerException'],['RuntimeException','IllegalArgumentException'],['RuntimeException','IndexOutOfBoundsException'],['IllegalArgumentException','NumberFormatException'],['IndexOutOfBoundsException','ArrayIndexOutOfBoundsException']].forEach(([a,b])=>ln(a,b));
  body.append(info);
  return [()=>N.IOException.n.onclick(),()=>N.RuntimeException.n.onclick(),()=>N.Error.n.onclick()];
};

W.threadstates = (body) => {
  const {box, svg} = stageBox(body, 450);
  const pos={NEW:[200,215],RUNNABLE:[820,215],BLOCKED:[820,66],WAITING:[1180,380],TIMED_WAITING:[460,380],TERMINATED:[1440,215]};
  const S={}; Object.entries(pos).forEach(([k,[x,y]])=>{ const e=h('div',{class:'state',style:{left:x+'px',top:y+'px'}},k); box.append(e); S[k]=e; });
  const L=(a,b,o)=>arrow(svg,pos[a][0]+(o?.dx1||0),pos[a][1]+(o?.dy1||0),pos[b][0]+(o?.dx2||0),pos[b][1]+(o?.dy2||0),{color:'#48484a',curve:o?.c||0});
  L('NEW','RUNNABLE',{dx1:150,dx2:-150}); L('RUNNABLE','TERMINATED',{dx1:150,dx2:-150});
  L('RUNNABLE','BLOCKED',{dx1:-40,dy1:-60,dx2:-40,dy2:60}); L('BLOCKED','RUNNABLE',{dx1:40,dy1:60,dx2:40,dy2:-60});
  L('RUNNABLE','WAITING',{dx1:120,dy1:55,dx2:-100,dy2:-55,c:-20}); L('WAITING','RUNNABLE',{dx1:-160,dy1:-30,dx2:60,dy2:60,c:20});
  L('RUNNABLE','TIMED_WAITING',{dx1:-120,dy1:55,dx2:100,dy2:-55,c:-20}); L('TIMED_WAITING','RUNNABLE',{dx1:160,dy1:-30,dx2:-60,dy2:60,c:20});
  const read=h('div',{class:'big-readout',style:{fontSize:'34px'}});
  let st=null, timer=null;
  const B={};
  const acts=[['new Thread(task)',null,'NEW','A Thread object is created but not started.'],['t.start()','NEW','RUNNABLE','start() schedules the new thread to execute run().'],['Thread.sleep(500)','RUNNABLE','TIMED_WAITING','Pauses for a limited time, then becomes RUNNABLE again.'],['other.join()','RUNNABLE','WAITING','Waits (no time limit) for another thread to terminate.'],['other thread ends','WAITING','RUNNABLE','join() returns; the thread can continue.'],['needs a monitor lock','RUNNABLE','BLOCKED','Waiting to acquire an intrinsic monitor lock.'],['lock acquired','BLOCKED','RUNNABLE','The lock is free; execution can continue.'],['run() completes','RUNNABLE','TERMINATED','run() has completed.']];
  const note=h('div',{class:'note'});
  function setS(k,msg){ st=k; Object.values(S).forEach(e=>e.classList.remove('on')); if(k) S[k].classList.add('on'); read.innerHTML = k?`t.getState() → <b style="color:#ffd60a">${k}</b>`:''; note.textContent=msg||''; acts.forEach(([l,from])=>{ B[l].disabled = from!==st && !(from===null && (st===null||st==='TERMINATED')); B[l].style.opacity=B[l].disabled?.3:1; }); }
  acts.forEach(([l,from,to,msg])=>{ B[l]=pill(l,()=>{ clearTimeout(timer); setS(to,msg); if(to==='TIMED_WAITING') timer=setTimeout(()=>setS('RUNNABLE','The 500 ms elapsed — back to RUNNABLE.'),1800); },'mono'); });
  body.insertBefore(h('div',{class:'ctrls',style:{gap:'12px'}},...acts.map(a=>B[a[0]])),box);
  body.append(h('div',{class:'ctrls',style:{gap:'40px'}},read,note));
  setS(null);
  const seq=['new Thread(task)','t.start()','Thread.sleep(500)','run() completes'];
  return seq.map(l=>()=>{ clearTimeout(timer); const a=acts.find(x=>x[0]===l); if(l==='run() completes') setS('TERMINATED',a[3]); else setS(a[2],a[3]); });
};

W.interleave = (body) => {
  const lanes=h('div',{style:{display:'grid',gap:'14px'}});
  const mkLane=(who,col)=>{ const track=h('div',{class:'track'}); lanes.append(h('div',{class:'lane'},h('div',{class:'who',style:{color:col}},who),track)); return track; };
  const tA=mkLane('Thread a','#ff453a'), tB=mkLane('Thread b','#ff9f0a'), tM=mkLane('main','#64d2ff');
  const con=h('div',{class:'console',style:{minHeight:'190px',padding:'18px 30px'}},h('h4',{},'Console — run #',h('span',{class:'runno'},'0')),h('div',{class:'out',style:{columns:2}}));
  body.append(h('div',{class:'ctrls'},pill('▶ Run TwoThreads',()=>run(),'go'),h('span',{class:'note'},'Simulated scheduler — the real order is chosen by the JVM / operating system.')),lanes,con);
  let n=0, token=0;
  async function run(){
    const my=++token; n++; con.querySelector('.runno').textContent=n;
    [tA,tB,tM].forEach(t=>t.innerHTML=''); const out=con.querySelector('.out'); out.textContent='';
    let a=1,b=1,slot=0; const ev=[];
    while(a<=3||b<=3){ if(b>3 || (a<=3 && Math.random()<.5)) ev.push(['A',a++]); else ev.push(['B',b++]); }
    for (const [w,i] of ev){
      await sleep(420); if(my!==token) return;
      const blk=h('div',{class:'blk',style:{left:(slot*175+10)+'px',width:'160px',background:w==='A'?'#ff453a':'#ff9f0a'}},`${w}: ${i}`);
      (w==='A'?tA:tB).append(blk); out.textContent += `${w}: ${i}\n`; slot++;
    }
    await sleep(500); if(my!==token) return;
    tM.append(h('div',{class:'blk',style:{left:(slot*175+10)+'px',width:'300px',background:'#64d2ff'}},'Both finished')); out.textContent+='Both finished';
  }
  run();
  return [()=>run(),()=>run()];
};

window.Widgets = W;
})();
