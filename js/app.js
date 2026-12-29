import {load,save} from './store.js';
import {t} from './i18n.js';
import {clean,buildExam,score} from './quiz.js';
const $=s=>document.querySelector(s), app=$('#app');
const S=load(), cache={};
let cfg, run=null, filter={q:'',group:'all',status:'all'};
const ICON={'computer-fundamentals':'🖥️','operating-system':'⚙️','ms-office':'📊','internet-security':'🔐','reading-comprehension':'📖','quantitative-aptitude':'🧮',reasoning:'🧩','general-awareness':'🌏'};
const tr=k=>t(k,S.lang), L=o=>o?.[S.lang]||o?.en||'';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const get=async f=>cache[f]??=fetch('data/'+f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>clean(d.questions??[])).catch(e=>{delete cache[f];throw e});
const btn=(act,label,cls='',v='')=>`<button data-act="${act}" data-v="${v}" class="${cls}">${label}</button>`;
const select=(name,vals,cur)=>`<select data-f="${name}" aria-label="${name}">${vals.map(v=>`<option value="${v}" ${v===cur?'selected':''}>${tr(v)}</option>`).join('')}</select>`;

function options(q,chosen,reveal,act){
  return q.options[S.lang].map((o,i)=>{
    const c=[chosen===i&&'sel',reveal&&i===q.answer&&'ok',reveal&&chosen===i&&i!==q.answer&&'bad'].filter(Boolean).join(' ');
    const sign=reveal?(i===q.answer?' ✓':chosen===i?' ✗':''):'';
    return `<button class="opt ${c}" data-act="${act}" data-v="${i}" aria-pressed="${chosen===i}"><b>${'ABCD'[i]}</b><span>${esc(o)}${sign}</span></button>`}).join('');
}
const meta=q=>`<p class="mute">${tr(q.difficulty)}, ${tr(q.source)}</p>`;
const explain=q=>`<p class="note">${esc(L(q.explanation))}</p>`;

async function home(){
  const cats=await Promise.all(cfg.categories.map(async c=>({c,n:(await get(c.file)).length,done:Object.keys(S.progress[c.id]||{}).length})));
  const last=S.results[0];
  app.innerHTML=`<section class="exam"><div><h1>${tr('final')}</h1><p>${cfg.exam.total} ${tr('questions')}, ${cfg.exam.minutes} ${tr('minutes')}</p>
  <a class="btn" href="#exam">${tr(S.exam?'resume':'start')}</a> ${last?`<a href="#result">${tr('last')}: ${last.score}/${last.max}</a>`:''}</div>
  <div class="omr" aria-hidden="true">${[1,4,10,15,16,21].reduce((a,n)=>(a[n]='<i class="f"></i>',a),Array(24).fill('<i></i>')).join('')}</div></section>
  <div class="stats">${[[cats.reduce((a,x)=>a+x.n,0),'questions'],[cats.reduce((a,x)=>a+x.done,0),'attempted'],[S.results[0]?`${S.results[0].score}/${S.results[0].max}`:'–','last']].map(([v,k])=>`<div><b>${v}</b>${tr(k)}</div>`).join('')}</div>
  <h2>${tr('pick')}</h2><div class="row"><input type="search" id="q" placeholder="${tr('search')}" aria-label="${tr('search')}" value="${esc(filter.q)}">
  ${select('group',['all','computer','aptitude','awareness'],filter.group)}${select('status',['all','started','new'],filter.status)}</div>
  <div class="grid">${cats.map(({c,n,done})=>`<a class="card" href="#cat/${c.id}" data-group="${c.group}" data-status="${done?'started':'new'}" data-text="${esc([c.name,...c.sub.map(s=>s.name)].map(x=>x.en+' '+x.hi).join(' ').toLowerCase())}">
  <span class="icon" aria-hidden="true">${ICON[c.id]||'📝'}</span><h3>${esc(L(c.name))}</h3><p class="mute">${c.sub.map(s=>esc(L(s.name))).join(', ')}</p><p class="count">${done}/${n} ${tr('attempted')}</p><progress max="${n||3}" value="${done}"></progress></a>`).join('')}</div>
  <p>${btn('reset',tr('reset'))}</p>`;
  applyFilter();
}
function applyFilter(){
  for(const el of document.querySelectorAll('.card'))el.hidden=!(el.dataset.text.includes(filter.q.toLowerCase())&&(filter.group==='all'||el.dataset.group===filter.group)&&(filter.status==='all'||el.dataset.status===filter.status));
}

async function category(id){
  const c=cfg.categories.find(x=>x.id===id); if(!c)return home();
  if(run?.id!==id)run={id,sub:'all',difficulty:'all',source:'all',i:0,picked:{}};
  const real=await get(c.file), pool=real.length?real:await get('demo.json');
  const list=pool.filter(q=>(!real.length||run.sub==='all'||q.sub===run.sub)&&['difficulty','source'].every(k=>run[k]==='all'||q[k]===run[k]));
  run.i=Math.max(0,Math.min(run.i,list.length-1)); run.q=list[run.i]; run.len=list.length;
  const q=run.q, a=q&&run.picked[q.id], done=Object.values(S.progress[id]||{});
  app.innerHTML=`<p><a href="#home">${tr('home')}</a></p><h1>${esc(L(c.name))}</h1>${real.length?'':`<p class="note">${tr('demo')} (data/${c.file})</p>`}
  <div class="row"><select data-f="sub" aria-label="sub"><option value="all">${tr('all')}</option>${c.sub.map(s=>`<option value="${s.id}" ${run.sub===s.id?'selected':''}>${esc(L(s.name))}</option>`).join('')}</select>
  ${select('difficulty',['all','Easy','Medium','Hard'],run.difficulty)}${select('source',['all','Previous Year','Practice','Predicted'],run.source)}</div>
  <p>${tr('score')}: ${done.filter(Boolean).length}/${done.length}</p>
  ${q?`<progress max="${list.length}" value="${run.i+1}"></progress><h2>${run.i+1}/${list.length}. ${esc(L(q.question))}</h2>${meta(q)}${options(q,a,a!=null,'answer')}
  <div aria-live="polite">${a!=null?`<p><b>${tr(a===q.answer?'correct':'incorrect')}</b></p>${explain(q)}`:''}</div>
  <div class="row">${btn('step',tr('prev'),'',-1)}${btn('step',tr('next'),'primary',1)}</div>`:`<p>${tr('none')}</p>`}`;
}

async function exam(){
  const real=await get(cfg.exam.file), list=buildExam(real,await get('demo.json'),cfg.exam.total);
  const sig=list.map(q=>q.id).join();
  if(!S.exam||S.exam.sig!==sig){S.exam={sig,i:0,answers:{},marked:{},end:Date.now()+cfg.exam.minutes*60000};save(S)}
  run={exam:true,list,real:real.length};
  if(Date.now()>=S.exam.end)return finish();
  const e=S.exam, q=list[e.i];
  app.innerHTML=`<div class="row"><span class="timer" id="timer" role="timer"></span></div>
  ${real.length<cfg.exam.total?`<p class="note">${tr('short')} ${real.length}/${cfg.exam.total}</p>`:''}
  <div class="layout"><section><h2>${e.i+1}/${list.length}. ${esc(L(q.question))}</h2>${options(q,e.answers[q.id],false,'choose')}
  <div class="row">${btn('go',tr('prev'),'',e.i-1)}${btn('go',tr('next'),'primary',e.i+1)}${btn('mark',(e.marked[q.id]?'★ ':'')+tr('mark'))}${btn('clear',tr('clear'))}</div></section>
  <aside><p class="legend">${['done','mark'].map(k=>`<span><i class="k-${k}"></i>${tr(k==='done'?'answered':'marked')}</span>`).join('')}</p><div class="palette">${list.map((x,i)=>btn('go',i+1,[e.marked[x.id]?'marked':e.answers[x.id]!=null?'done':'',i===e.i?'cur':''].join(' '),i)).join('')}</div>
  <p>${btn('submit',tr('submit'),'primary')}</p></aside></div>`;
  tick();
}
function tick(){
  const el=$('#timer'); if(!el||!S.exam)return;
  const s=Math.max(0,Math.ceil((S.exam.end-Date.now())/1000));
  el.textContent=[s/3600,s/60%60,s%60].map(n=>String(Math.floor(n)).padStart(2,'0')).join(':');
  if(!s)finish();
}
function finish(){
  const answers=S.exam.answers;
  // Keep a snapshot so review still works after the JSON file changes.
  S.results=[{...score(run.list,answers,cfg.exam),answers,list:run.list}];
  S.exam=null; save(S); location.hash='result';
}
function result(){
  const r=S.results[0]; if(!r)return home();
  app.innerHTML=`<p><a href="#home">${tr('home')}</a></p><div class="center"><h1>${tr('score')}: ${r.score}/${r.max}</h1><div class="dial" style="--p:${Math.max(0,r.score/r.max*100)}%">${Math.round(Math.max(0,r.score/r.max*100))}%</div></div>
  <p class="center">${['correct','incorrect','unanswered'].map(k=>`${tr(k)}: <b>${r[k]}</b>`).join(', ')}</p><h2>${tr('review')}</h2>
  ${r.list.map((q,i)=>{const a=r.answers[q.id];return `<details><summary>${i+1}. ${tr(a==null?'unanswered':a===q.answer?'correct':'incorrect')}: ${esc(L(q.question))}</summary>
  <p>${tr('your')}: ${a==null?'–':'ABCD'[a]}</p>${options(q,a,true,'none')}${explain(q)}</details>`}).join('')}`;
}

async function render(){
  document.documentElement.lang=S.lang;
  document.documentElement.dataset.theme=S.theme;
  $('#lang').textContent=S.lang==='en'?'हिंदी':'English';
  $('#theme').textContent=tr(S.theme==='dark'?'light':'dark');
  const [page,id]=location.hash.slice(1).split('/');
  try{
    cfg??=await fetch('data/categories.json').then(r=>r.json());
    await (page==='cat'?category(id):page==='exam'?exam():page==='result'?result():home());
  }catch(e){console.error(e);app.textContent=tr('error')}
}

document.addEventListener('click',ev=>{
  const b=ev.target.closest('button'); if(!b)return;
  const {act,v}=b.dataset, e=S.exam, q=run?.exam?run.list[e?.i]:run?.q;
  if(b.id==='lang')S.lang=S.lang==='en'?'hi':'en';
  else if(b.id==='theme')S.theme=S.theme==='dark'?'':'dark';
  else if(act==='answer'){if(run.picked[q.id]!=null)return;run.picked[q.id]=+v;(S.progress[run.id]??={})[q.id]=+v===q.answer}
  else if(act==='step')run.i+=+v;
  else if(act==='choose')e.answers[q.id]=+v;
  else if(act==='clear')delete e.answers[q.id];
  else if(act==='mark')e.marked[q.id]=!e.marked[q.id];
  else if(act==='go')e.i=Math.max(0,Math.min(+v,run.list.length-1));
  else if(act==='submit'){
    if(!b.dataset.sure){b.dataset.sure=1;b.textContent=`${tr('confirm')} ${score(run.list,e.answers).unanswered}`;return}
    return finish();
  }
  else if(act==='reset'){S.progress={};S.results=[];S.exam=null;run=null}
  else return;
  save(S); const y=scrollY; render().then(()=>scrollTo(0,y));
});
document.addEventListener('input',ev=>{if(ev.target.id==='q'){filter.q=ev.target.value;applyFilter()}});
document.addEventListener('change',ev=>{
  const k=ev.target.dataset.f; if(!k)return;
  if(k==='group'||k==='status'){filter[k]=ev.target.value;applyFilter()}
  else{run[k]=ev.target.value;run.i=0;render()}
});
addEventListener('hashchange',()=>{scrollTo(0,0);render()});
setInterval(tick,1000);
render();
