const COLORS=['#4f46e5','#0d9488','#d97706','#be185d'];
let proj, stream, rows=[];
Promise.all([fetch('data/project.json').then(r=>r.json()),fetch('data/reasoning.json').then(r=>r.json())])
.then(([p,s])=>{proj=p;stream=s;init();});
function init(){
  document.getElementById('s-states').textContent=proj.stats.total_commits;
  document.getElementById('s-weeks').textContent=proj.stats.weeks_completed;
  document.getElementById('s-nash').textContent=proj.stats.nash_epsilon.toFixed(3);
  buildTimeline();buildLedger();buildTable();startStream();
}
function buildTimeline(){
  const el=document.getElementById('tl');const wks=Object.keys(proj.scores_by_week).sort();
  wks.forEach(w=>{const sc=proj.scores_by_week[w];const avg=sc.reduce((a,b)=>a+b.score,0)/sc.length;
    const row=document.createElement('div');row.className='trow';
    const bars=sc.map((s,i)=>'<div class="bar" style="height:'+(s.score/1.5)+'px;background:'+COLORS[i%4]+'" title="'+s.model+': '+s.score+'"></div>').join('');
    row.innerHTML='<div class="wk">'+w.replace('week-','W')+'</div><div class="bars">'+bars+'</div><div class="avg" style="color:'+(avg>60?'#059669':'#d97706')+'">'+avg.toFixed(0)+'</div>';
    row.onclick=()=>{rows=rows.filter(r=>r.week===w);buildTable();};el.appendChild(row);});
}
function buildLedger(){
  const el=document.getElementById('lg');
  proj.ledger.forEach(e=>{const d=document.createElement('div');
    d.className='node '+(e.status==='completed'?'done':'fail');
    d.innerHTML='<div class="dot"></div><div class="id">'+(e.hash?e.hash.slice(0,6):'—')+'</div>';
    d.title=e.model+' · '+e.week;d.onclick=()=>alert(e.model+'\n'+e.week+'\nhash: '+(e.hash||'')+'\nprev: '+(e.prev_hash||'genesis'));
    el.appendChild(d);});
}
function buildTable(){
  if(rows.length===0){stream.forEach(s=>rows.push({model:s.model.replace('_','/'),week:s.week,score:'—',status:s.status}));
    Object.entries(proj.scores_by_week).forEach(([w,sc])=>sc.forEach(s=>{const r=rows.find(x=>x.week===w&&x.model.includes(s.model.split(':')[0]));if(r)r.score=s.score;}));}
  const tb=document.querySelector('#tb tbody');tb.innerHTML='';
  rows.slice(0,14).forEach(r=>{const tr=document.createElement('tr');
    tr.innerHTML='<td>'+r.model+'</td><td>'+r.week+'</td><td class="score">'+r.score+'</td><td>'+r.status+'</td>';tb.appendChild(tr);});
}
document.querySelectorAll('#tb th').forEach(th=>th.onclick=()=>{const k=th.dataset.k;rows.sort((a,b)=>String(a[k]).localeCompare(String(b[k])));buildTable();});
function startStream(){let i=0;function next(){if(!stream.length)return;const s=stream[i%stream.length];i++;
  const ci=(s.model.charCodeAt(0))%4;
  document.getElementById('rs-meta').innerHTML='<span class="chip '+['indigo','teal','amber','rose'][ci]+'">'+s.model.replace('_','/')+'</span><span class="chip hash">'+s.hash+'</span><span class="chip" style="background:#f1f5f9;color:#475569">'+s.week+'</span>';
  type(s.text);}
  function type(t){const el=document.getElementById('rs-txt');el.innerHTML='';let j=0;
    const iv=setInterval(()=>{if(j>=t.length){clearInterval(iv);setTimeout(next,1800);return;}
      el.innerHTML=t.slice(0,j).replace(/</g,'&lt;')+'<span class="cursor"></span>';j+=3;el.scrollTop=el.scrollHeight;},12);}
  next();}