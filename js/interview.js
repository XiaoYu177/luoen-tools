(function () {
  'use strict';

  /* ── Markdown ── */
  function md(text) {
    if (!text) return '';
    let h = text
      .replace(/```[\w]*\n([\s\S]*?)```/g, (_,c)=>`<pre><code>${esc(c.trim())}</code></pre>`)
      .replace(/`([^`]+)`/g, (_,c)=>`<code>${esc(c)}</code>`)
      .replace(/^### (.+)$/gm,'<h3>$1</h3>')
      .replace(/^## (.+)$/gm,'<h2>$1</h2>')
      .replace(/^# (.+)$/gm,'<h1>$1</h1>')
      .replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g,'<em>$1</em>')
      .replace(/^> (.+)$/gm,'<blockquote>$1</blockquote>')
      .replace(/^[-•] (.+)$/gm,'<li>$1</li>')
      .replace(/^\d+\. (.+)$/gm,'<li>$1</li>');
    h = h.replace(/((<li>.*<\/li>\n?)+)/g, m=>`<ul>${m}</ul>`);
    h = h.replace(/^\|(.+)\|\n\|[-| :]+\|\n((\|.+\|\n?)+)/gm, match => {
      const rows = match.trim().split('\n').filter(r=>!r.match(/^[\| \-:]+$/));
      const head = rows[0].split('|').filter(c=>c.trim()).map(c=>`<th>${c.trim()}</th>`).join('');
      const body = rows.slice(1).map(r=>'<tr>'+r.split('|').filter(c=>c.trim()).map(c=>`<td>${c.trim()}</td>`).join('')+'</tr>').join('');
      return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
    });
    h = h.split('\n').map(line => {
      if (/^<(h[1-6]|ul|ol|li|pre|blockquote|table|thead|tbody|tr|th|td)/.test(line.trim())) return line;
      if (!line.trim()) return '';
      return `<p>${line}</p>`;
    }).join('\n').replace(/<p>\s*<\/p>/g,'');
    return h;
  }
  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function debounce(fn,ms){ let t; return function(...a){ clearTimeout(t); t=setTimeout(()=>fn.apply(this,a),ms); }; }

  /* ── 状态 ── */
  const STORAGE = 'iv_mastered_v3';
  let mastered = new Set(JSON.parse(localStorage.getItem(STORAGE)||'[]'));
  function save(){ localStorage.setItem(STORAGE,JSON.stringify([...mastered])); }

  let curDir='all', curDiff='all', curKw='';
  let filteredCache=[], curIdx=0;

  /* ── 难度徽章 ── */
  function badge(d){
    const m={easy:['基础','iv-diff-easy'],medium:['进阶','iv-diff-medium'],hard:['挑战','iv-diff-hard']};
    const [l,c]=m[d]||['—',''];
    return `<span class="iv-diff ${c}">${l}</span>`;
  }

  /* ── 过滤 ── */
  function filtered(){
    return INTERVIEW_QUESTIONS.filter(q=>{
      const dOk = curDir==='all'||q.cat===curDir;
      const fOk = curDiff==='all'||q.difficulty===curDiff;
      const kOk = !curKw||q.question.toLowerCase().includes(curKw)||(q.tags&&q.tags.some(t=>t.toLowerCase().includes(curKw)));
      return dOk&&fOk&&kOk;
    });
  }

  /* ── 左侧方向导航 ── */
  function buildDirNav(){
    const el = document.getElementById('dirNav');
    if(!el) return;
    PRODUCT_DIRECTIONS.forEach(dir=>{
      const cnt = dir.id==='all' ? INTERVIEW_QUESTIONS.length : INTERVIEW_QUESTIONS.filter(q=>q.cat===dir.id).length;
      if(dir.id!=='all'&&cnt===0) return;
      const btn = document.createElement('button');
      btn.className='iv-dir-btn'+(dir.id==='all'?' active':'');
      btn.dataset.dir = dir.id;
      btn.innerHTML=`<span class="iv-dir-icon">${dir.icon}</span><span class="iv-dir-name">${dir.label}</span><span class="iv-dir-num">${cnt}</span>`;
      el.appendChild(btn);
    });
    el.addEventListener('click',e=>{
      const btn=e.target.closest('.iv-dir-btn'); if(!btn) return;
      curDir=btn.dataset.dir;
      el.querySelectorAll('.iv-dir-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const dir=PRODUCT_DIRECTIONS.find(d=>d.id===curDir);
      const title=document.getElementById('dirTitle');
      const sub=document.getElementById('dirSub');
      if(title) title.textContent=dir?dir.label+' 面试题':'全部面试题';
      renderAll();
    });

    document.querySelectorAll('.iv-diff-nav-btn').forEach(btn=>{
      btn.addEventListener('click',()=>{
        curDiff=btn.dataset.diff;
        document.querySelectorAll('.iv-diff-nav-btn').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        renderAll();
      });
    });
  }

  /* ── 技能树（右侧） ── */
  function buildSkillsPanel(){
    const list=document.getElementById('skillsList');
    const st=document.getElementById('skillTotal');
    const sm=document.getElementById('skillModTotal');
    if(!list) return;
    if(st) st.textContent=TOTAL_SKILL_POINTS;
    if(sm) sm.textContent=SKILL_MODULES.length;

    SKILL_MODULES.forEach(mod=>{
      const wrap=document.createElement('div');
      wrap.className='iv-skill-module';

      const hd=document.createElement('div');
      hd.className='iv-skill-module-hd';
      hd.innerHTML=`<span class="iv-skill-module-icon">${mod.icon}</span><span class="iv-skill-module-name">${mod.label}</span><span class="iv-skill-module-toggle">▶</span>`;
      hd.addEventListener('click',()=>{ wrap.classList.toggle('open'); });
      wrap.appendChild(hd);

      const tags=document.createElement('div');
      tags.className='iv-skill-tags'; tags.style.display='none';
      wrap.addEventListener('click',e=>{
        if(e.target.closest('.iv-skill-module-hd')) {
          tags.style.display = wrap.classList.contains('open') ? 'flex' : 'none';
        }
      });

      mod.skills.forEach(sk=>{
        const tag=document.createElement('span');
        tag.className='iv-skill-tag'+(sk.img?' iv-skill-tag-img':'');
        tag.textContent=sk.name;
        tag.addEventListener('click',e=>{ e.stopPropagation(); openSkillModal(sk,mod); });
        tags.appendChild(tag);
      });
      wrap.appendChild(tags);
      list.appendChild(wrap);
    });
  }

  function openSkillModal(sk,mod){
    document.getElementById('skillModalCat').textContent=`${mod.icon} ${mod.label}`;
    document.getElementById('skillModalName').textContent=sk.name;
    document.getElementById('skillModalDesc').textContent=sk.desc;
    const imgWrap=document.getElementById('skillModalImg');
    imgWrap.className='iv-skill-img-wrap';
    if(sk.img){
      imgWrap.innerHTML=`<img src="${sk.img}" alt="${sk.name}" loading="lazy" onerror="this.parentElement.innerHTML='<div class=iv-skill-img-placeholder>暂无图解</div>'" />`;
    } else {
      imgWrap.innerHTML=`<div class="iv-skill-img-placeholder">该技能点暂无图解，可查看下方相关面试题</div>`;
    }
    const related=INTERVIEW_QUESTIONS.filter(q=>q.question.includes(sk.name)||(q.tags&&q.tags.some(t=>sk.name.includes(t)))||q.answer.includes(sk.name)).slice(0,4);
    const relWrap=document.getElementById('skillModalRelated');
    relWrap.className='iv-skill-related';
    if(related.length){
      relWrap.innerHTML=`<div class="iv-skill-related-label">相关面试题</div><div class="iv-skill-related-list">${related.map(q=>`<span class="iv-skill-related-item" data-qid="${q.id}">${q.question.slice(0,22)}…</span>`).join('')}</div>`;
      relWrap.querySelectorAll('.iv-skill-related-item').forEach(el=>{
        el.addEventListener('click',()=>{
          closeSkillModal();
          const q=INTERVIEW_QUESTIONS.find(x=>x.id==el.dataset.qid);
          if(q) openModal(q,INTERVIEW_QUESTIONS.indexOf(q),INTERVIEW_QUESTIONS);
        });
      });
    } else relWrap.innerHTML='';
    document.getElementById('skillOverlay').classList.add('open');
    document.body.style.overflow='hidden';
  }
  function closeSkillModal(){ document.getElementById('skillOverlay').classList.remove('open'); document.body.style.overflow=''; }
  document.getElementById('skillModalClose')?.addEventListener('click',closeSkillModal);
  document.getElementById('skillOverlay')?.addEventListener('click',e=>{ if(e.target===e.currentTarget) closeSkillModal(); });

  /* ── 本小时推荐 ── */
  function renderHourly(){
    const q=getHourlyQuestion();
    if(!q) return;
    const dir=PRODUCT_DIRECTIONS.find(d=>d.id===q.cat);
    const mq=document.getElementById('miniHourlyQ');
    const md_=document.getElementById('miniHourlyDiff');
    const btn=document.getElementById('miniHourlyBtn');
    if(mq) mq.textContent=q.question;
    if(md_) md_.outerHTML=badge(q.difficulty).replace('<span','<span id="miniHourlyDiff"');
    if(btn) btn.onclick=()=>openModal(q,INTERVIEW_QUESTIONS.indexOf(q),INTERVIEW_QUESTIONS);
  }
  function renderCountdown(){
    const el=document.getElementById('countdown');
    if(!el) return;
    const now=new Date(), next=new Date(now);
    next.setHours(now.getHours()+1,0,0,0);
    const d=next-now;
    el.textContent=`${String(Math.floor(d/60000)).padStart(2,'0')}:${String(Math.floor((d%60000)/1000)).padStart(2,'0')}`;
  }

  /* ── 精选题 ── */
  function renderFeatured(pool){
    const grid=document.getElementById('featuredGrid');
    const info=document.getElementById('featuredTime');
    const section=document.getElementById('featuredSection');
    if(!grid) return;
    if(info) info.textContent=`${new Date().getHours()}:00 已刷新`;

    // 如果有筛选条件，精选从当前pool里取；否则全量随机
    const source = (curDir==='all'&&curDiff==='all'&&!curKw) ? getDailyFeatured(6) : pool.filter(q=>q.hot).slice(0,6);
    if(!source.length){ if(section) section.style.display='none'; return; }
    if(section) section.style.display='';

    grid.innerHTML='';
    source.forEach((q,i)=>{
      const dir=PRODUCT_DIRECTIONS.find(d=>d.id===q.cat);
      const card=document.createElement('div');
      card.className='iv-fcard';
      card.style.animationDelay=`${i*0.05}s`;
      card.innerHTML=`
        <div class="iv-fcard-top">
          <span class="iv-fcard-cat">${dir?dir.icon+' '+dir.label:''}</span>
          ${badge(q.difficulty)}
        </div>
        <div class="iv-fcard-q">${q.question}</div>
        <div class="iv-fcard-tags">${(q.tags||[]).map(t=>`<span class="iv-fcard-tag">${t}</span>`).join('')}</div>
        <div class="iv-fcard-foot"><span class="iv-fcard-hint">点击查看解析</span><span class="iv-fcard-arrow">↗</span></div>`;
      card.addEventListener('click',()=>openModal(q,pool.indexOf(q),pool));
      grid.appendChild(card);
    });
  }

  /* ── 题目列表 ── */
  function renderList(pool){
    const list=document.getElementById('qList');
    const empty=document.getElementById('ivEmpty');
    const countEl=document.getElementById('qCount');
    const listCount=document.getElementById('listCount');
    if(!list) return;
    if(countEl) countEl.textContent=pool.length;
    if(listCount) listCount.textContent=`${pool.length} 道`;
    if(!pool.length){ list.innerHTML=''; if(empty) empty.style.display='block'; return; }
    if(empty) empty.style.display='none';
    list.innerHTML='';
    pool.forEach((q,i)=>{
      const done=mastered.has(q.id);
      const item=document.createElement('div');
      item.className='iv-qitem'+(done?' mastered':'');
      item.style.animationDelay=`${Math.min(i*0.02,0.3)}s`;
      item.innerHTML=`
        <span class="iv-qnum">${i+1}</span>
        ${q.hot?'<span class="iv-qhot">HOT</span>':''}
        <div class="iv-qbody">
          <div class="iv-qtitle">${q.question}</div>
          <div class="iv-qtags">${(q.tags||[]).map(t=>`<span class="iv-qtag">${t}</span>`).join('')}</div>
        </div>
        <div class="iv-qright">
          ${badge(q.difficulty)}
          <span class="iv-qcheck"><svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></span>
        </div>`;
      item.addEventListener('click',()=>openModal(q,i,pool));
      list.appendChild(item);
    });
  }

  /* ── 统一渲染 ── */
  function renderAll(){
    filteredCache=filtered();
    updateProgress();
    renderFeatured(filteredCache);
    renderList(filteredCache);
  }

  /* ── 弹窗 ── */
  function openModal(q,idx,pool){
    filteredCache=pool||filtered();
    curIdx=filteredCache.indexOf(q); if(curIdx<0) curIdx=idx||0;
    const dir=PRODUCT_DIRECTIONS.find(d=>d.id===q.cat);
    document.getElementById('modalCat').textContent=dir?`${dir.icon} ${dir.label}`:'';
    document.getElementById('modalDiff').outerHTML=badge(q.difficulty).replace('<span','<span id="modalDiff"');
    document.getElementById('modalQ').textContent=q.question;
    document.getElementById('modalAnswer').innerHTML=md(q.answer);
    document.getElementById('modalTags').innerHTML=(q.tags||[]).map(t=>`<span class="iv-fcard-tag">${t}</span>`).join('');
    const mb=document.getElementById('masterBtn');
    mb.className='iv-master-btn'+(mastered.has(q.id)?' done':'');
    mb.onclick=()=>toggleMastered(q.id,mb);
    document.getElementById('prevBtn').onclick=prevQ;
    document.getElementById('nextBtn').onclick=nextQ;
    document.getElementById('overlay').classList.add('open');
    document.body.style.overflow='hidden';
  }
  function closeModal(){ document.getElementById('overlay').classList.remove('open'); document.body.style.overflow=''; }
  function nextQ(){ if(!filteredCache.length) return; curIdx=(curIdx+1)%filteredCache.length; openModal(filteredCache[curIdx],curIdx,filteredCache); }
  function prevQ(){ if(!filteredCache.length) return; curIdx=(curIdx-1+filteredCache.length)%filteredCache.length; openModal(filteredCache[curIdx],curIdx,filteredCache); }
  function toggleMastered(id,btn){ mastered.has(id)?mastered.delete(id):mastered.add(id); save(); updateProgress(); renderList(filteredCache); btn.className='iv-master-btn'+(mastered.has(id)?' done':''); }

  document.getElementById('modalClose')?.addEventListener('click',closeModal);
  document.getElementById('overlay')?.addEventListener('click',e=>{ if(e.target===e.currentTarget) closeModal(); });
  document.addEventListener('keydown',e=>{
    if(document.getElementById('overlay').classList.contains('open')){
      if(e.key==='Escape') closeModal();
      if(e.key==='ArrowRight'||e.key==='n') nextQ();
      if(e.key==='ArrowLeft'||e.key==='p') prevQ();
    }
    if(document.getElementById('skillOverlay').classList.contains('open')&&e.key==='Escape') closeSkillModal();
  });

  /* ── 进度 ── */
  function updateProgress(){
    const total=INTERVIEW_QUESTIONS.length;
    const done=mastered.size;
    const fill=document.getElementById('progFill');
    const pd=document.getElementById('progDone');
    const pt=document.getElementById('progTotal');
    if(fill) fill.style.width=(total?Math.round(done/total*100):0)+'%';
    if(pd) pd.textContent=done;
    if(pt) pt.textContent=total;
  }

  /* ── 搜索 ── */
  function bindSearch(){
    const iv=document.getElementById('ivSearch');
    const gs=document.getElementById('globalSearch');
    const doSearch=debounce(function(){ curKw=this.value.trim().toLowerCase(); renderAll(); },200);
    iv?.addEventListener('input',doSearch);
    gs?.addEventListener('input',function(){
      curKw=this.value.trim().toLowerCase();
      curDir='all';
      document.querySelectorAll('.iv-dir-btn').forEach((b,i)=>b.classList.toggle('active',i===0));
      renderAll();
    });
  }

  /* ── 随机一题 ── */
  document.getElementById('shuffleBtn')?.addEventListener('click',()=>{
    const pool=filtered(); if(!pool.length) return;
    const q=pool[Math.floor(Math.random()*pool.length)];
    openModal(q,pool.indexOf(q),pool);
  });

  /* ── 整点刷新 ── */
  function scheduleRefresh(){
    const now=new Date(), next=new Date(now);
    next.setHours(now.getHours()+1,0,0,0);
    setTimeout(()=>{ renderHourly(); renderFeatured(filtered()); scheduleRefresh(); }, next-now);
  }

  /* ── Init ── */
  document.addEventListener('DOMContentLoaded',()=>{
    buildDirNav();
    buildSkillsPanel();
    renderHourly();
    renderAll();
    bindSearch();
    updateProgress();
    renderCountdown();
    setInterval(renderCountdown,1000);
    scheduleRefresh();
  });
})();
