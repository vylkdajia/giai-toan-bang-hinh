'use strict';
const byId=id=>document.getElementById(id);
const topic=byId('topic'),level=byId('level'),query=byId('query'),results=byId('results');
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').trim();
function add(tag,into,value,cls){
  const el=document.createElement(tag);if(value!==undefined)el.textContent=value;if(cls)el.className=cls;into.append(el);return el;
}
TOPICS.forEach(t=>add('option',topic,t.name).value=t.id);
[...new Set(PROBLEMS.map(p=>p.level))].forEach(l=>add('option',level,l));
try{
  const prior=JSON.parse(sessionStorage.getItem('gtbh-filters')||'{}');
  query.value=typeof prior.q==='string'?prior.q:'';
  if(TOPICS.some(t=>t.id===prior.t))topic.value=prior.t;
  if(PROBLEMS.some(p=>p.level===prior.l))level.value=prior.l;
}catch{}
function render(){
  const terms=clean(query.value).split(/\s+/).filter(Boolean);
  const matches=PROBLEMS.filter(p=>(!topic.value||topic.value===p.topic)&&(!level.value||level.value===p.level)&&terms.every(t=>clean([p.title,p.math,p.summary,p.skill,TOPICS.find(x=>x.id===p.topic)?.name].join(' ')).includes(t)));
  try{sessionStorage.setItem('gtbh-filters',JSON.stringify({q:query.value,t:topic.value,l:level.value}))}catch{}
  results.replaceChildren();byId('count').textContent=matches.length+' bài toán';
  if(!matches.length){
    const box=add('div',results,undefined,'empty');add('p',box,'Không có bài phù hợp. Thử từ khóa khác hoặc bỏ bộ lọc.');
    add('button',box,'Xóa bộ lọc').onclick=()=>{query.value=topic.value=level.value='';render();query.focus()};return;
  }
  for(const t of TOPICS){
    const list=matches.filter(p=>p.topic===t.id);if(!list.length)continue;
    const box=add('section',results,undefined,'group'),head=add('h3',box);
    add('span',head,t.mark,'mark').setAttribute('aria-hidden','true');head.append(t.name);
    const grid=add('div',box,undefined,'grid');
    for(const p of list){
      const a=add('a',grid,undefined,'card');a.href=lessonLink(p);
      add('span',a,p.level,'level');add('p',a,p.math,'math');add('h4',a,p.title);add('p',a,p.summary);add('span',a,'Mở bài →','open');
    }
  }
}
byId('filters').onsubmit=e=>e.preventDefault();query.oninput=topic.onchange=level.onchange=render;render();
