/* =========================================================================
   PAINEL DE ESTUDOS — lógica de interface
   ========================================================================= */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));

/* ---------- Contadores do cabeçalho ---------- */
$('#cFlash').textContent  = FLASHCARDS.length;
$('#cProvas').textContent = PROVAS.length;
$('#cBB').textContent     = BATEBOLA.length;
$('#cSlides').textContent = SLIDES.length;

/* ---------- Navegação por abas ---------- */
$$('#tabs .tab').forEach(tab => {
  tab.addEventListener('click', () => {
    $$('#tabs .tab').forEach(t => t.classList.remove('active'));
    $$('section.panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    $('#' + tab.dataset.p).classList.add('active');
    window.scrollTo({top:0, behavior:'smooth'});
  });
});

/* =========================================================================
   RESUMOS
   ========================================================================= */
(function renderResumos(){
  const box = $('#resumosBox');
  box.innerHTML = RESUMOS.map((r, i) => {
    const blocos = r.blocos.map(b => {
      let inner = `<h4>${esc(b.h)}</h4>`;
      if (b.p)   inner += `<p>${esc(b.p)}</p>`;
      if (b.lista) inner += `<ul>${b.lista.map(li => `<li>${esc(li)}</li>`).join('')}</ul>`;
      return inner;
    }).join('');
    return `<details class="acc" ${i===0?'open':''}>
      <summary><span class="ic">${r.icone}</span>${esc(r.titulo)}<span class="arrow">▾</span></summary>
      <div class="body">${blocos}</div>
    </details>`;
  }).join('');
})();

/* =========================================================================
   SLIDES
   ========================================================================= */
(function slides(){
  let i = 0;
  const stage = $('#slideStage');
  function render(){
    const s = SLIDES[i];
    let html = '', cls = 'slide-stage';
    if (s.tipo === 'capa'){
      cls += ' capa';
      html = `<h3>${esc(s.titulo)}</h3><div class="sub">${esc(s.sub||'')}</div>${s.nota?`<div class="nota">${esc(s.nota)}</div>`:''}`;
    } else if (s.tipo === 'secao'){
      cls += ' secao';
      html = `<div class="slide-kick">Módulo</div><h3>${esc(s.titulo)}</h3>`;
    } else {
      html = `<div class="slide-kick">${esc(SLIDES[i].kick||'Tópico')}</div><h3>${esc(s.titulo)}</h3>
        <ul>${(s.bullets||[]).map(b => `<li>${esc(b)}</li>`).join('')}</ul>`;
    }
    stage.className = cls;
    stage.innerHTML = html;
    $('#slideCount').textContent = `${i+1} / ${SLIDES.length}`;
    $('#slideBar').style.width = ((i+1)/SLIDES.length*100) + '%';
  }
  const next = () => { i = (i+1) % SLIDES.length; render(); };
  const prev = () => { i = (i-1+SLIDES.length) % SLIDES.length; render(); };
  $('#nextSlide').addEventListener('click', next);
  $('#prevSlide').addEventListener('click', prev);
  document.addEventListener('keydown', e => {
    if (!$('#slides').classList.contains('active')) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
  render();
})();

/* =========================================================================
   FLASHCARDS
   ========================================================================= */
(function flashcards(){
  let deck = [...FLASHCARDS];
  let i = 0, filter = 'Todos';
  const temas = ['Todos', ...new Set(FLASHCARDS.map(c => c.tema))];

  $('#flashFilter').innerHTML = temas.map(t =>
    `<span class="ftag ${t==='Todos'?'on':''}" data-t="${esc(t)}">${esc(t)}</span>`).join('');

  function applyFilter(){
    deck = filter === 'Todos' ? [...FLASHCARDS] : FLASHCARDS.filter(c => c.tema === filter);
    i = 0; render();
  }
  function render(){
    const c = deck[i];
    $('#flashCard').classList.remove('flip');
    $('#fTemaF').textContent = c.tema;
    $('#fTemaB').textContent = c.tema;
    $('#fFront').textContent = c.q;
    $('#fBack').textContent  = c.a;
    $('#flashCount').textContent = `${i+1} / ${deck.length}`;
  }
  const next = () => { i = (i+1) % deck.length; render(); };
  const prev = () => { i = (i-1+deck.length) % deck.length; render(); };

  $('#flashCard').addEventListener('click', () => $('#flashCard').classList.toggle('flip'));
  $('#nextFlash').addEventListener('click', next);
  $('#prevFlash').addEventListener('click', prev);
  $('#shuffleFlash').addEventListener('click', () => {
    for (let k = deck.length-1; k>0; k--){ const j = Math.floor(Math.random()*(k+1)); [deck[k],deck[j]]=[deck[j],deck[k]]; }
    i = 0; render();
  });
  $$('#flashFilter .ftag').forEach(tag => tag.addEventListener('click', () => {
    $$('#flashFilter .ftag').forEach(t => t.classList.remove('on'));
    tag.classList.add('on'); filter = tag.dataset.t; applyFilter();
  }));
  document.addEventListener('keydown', e => {
    if (!$('#flash').classList.contains('active')) return;
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
    if (e.key === ' '){ e.preventDefault(); $('#flashCard').classList.toggle('flip'); }
  });
  render();
})();

/* =========================================================================
   QUESTÕES DE PROVA
   ========================================================================= */
(function provas(){
  const LET = ['A','B','C','D','E','F'];
  $('#provasBox').innerHTML = PROVAS.map((q, qi) => {
    const alts = (q.alternativas||[]).map((a, ai) =>
      `<li class="alt" data-q="${qi}" data-a="${ai}"><span class="let">${LET[ai]}</span><span>${esc(a)}</span></li>`).join('');
    const altsBlock = q.discursiva
      ? `<div class="lead" style="margin:4px 0 0">Questão discursiva.</div>`
      : `<ul class="alts">${alts}</ul>`;
    return `<div class="q">
      <div class="qh"><span class="qn">${esc(q.n)}</span><span class="src">${esc(q.fonte)}</span></div>
      <div class="enun">${esc(q.enunciado)}</div>
      ${altsBlock}
      <span class="show-ans" data-q="${qi}">${q.discursiva?'📖 Ver gabarito comentado':'💡 Ver justificativa'}</span>
      <div class="explain" id="exp-${qi}">${q.discursiva?'':`<b>Gabarito: ${q.correta>=0?LET[q.correta]:'—'}.</b> `}${esc(q.justificativa)}</div>
    </div>`;
  }).join('');

  $$('#provasBox .alt').forEach(alt => alt.addEventListener('click', () => {
    const qi = +alt.dataset.q, ai = +alt.dataset.a, q = PROVAS[qi];
    const set = $$(`.alt[data-q="${qi}"]`);
    set.forEach(a => a.classList.remove('correct','wrong'));
    $$(`.alt[data-q="${qi}"]`).forEach(a => {
      if (+a.dataset.a === q.correta) a.classList.add('correct');
    });
    if (ai !== q.correta) alt.classList.add('wrong');
    $('#exp-'+qi).classList.add('show');
  }));
  $$('#provasBox .show-ans').forEach(s => s.addEventListener('click', () => {
    const qi = +s.dataset.q, q = PROVAS[qi];
    $('#exp-'+qi).classList.toggle('show');
    if (!q.discursiva && q.correta>=0)
      $$(`.alt[data-q="${qi}"]`).forEach(a => { if (+a.dataset.a===q.correta) a.classList.add('correct'); });
  }));
})();

/* =========================================================================
   BATE-BOLA
   ========================================================================= */
(function batebola(){
  let order = [...BATEBOLA.keys()];
  let i = 0, hit = 0, miss = 0, revealed = false;
  $('#bbTot').textContent = BATEBOLA.length;

  function render(){
    const c = BATEBOLA[order[i]];
    $('#bbQ').textContent = c.q;
    $('#bbA').textContent = c.a;
    $('#bbA').classList.remove('show');
    $('#bbIdx').textContent = i+1;
    revealed = false;
  }
  function advance(){
    if (i < order.length-1){ i++; render(); }
    else { $('#bbQ').textContent = '🏁 Fim! Acertos: '+hit+' · Erros: '+miss; $('#bbA').classList.remove('show'); }
  }
  $('#bbReveal').addEventListener('click', () => { $('#bbA').classList.add('show'); revealed = true; });
  $('#bbHitBtn').addEventListener('click', () => { hit++; $('#bbHit').textContent = hit; advance(); });
  $('#bbMissBtn').addEventListener('click', () => { miss++; $('#bbMiss').textContent = miss; advance(); });
  $('#bbReset').addEventListener('click', () => {
    order = [...BATEBOLA.keys()];
    for (let k = order.length-1; k>0; k--){ const j = Math.floor(Math.random()*(k+1)); [order[k],order[j]]=[order[j],order[k]]; }
    i = 0; hit = 0; miss = 0; $('#bbHit').textContent = 0; $('#bbMiss').textContent = 0; render();
  });
  document.addEventListener('keydown', e => {
    if (!$('#batebola').classList.contains('active')) return;
    if (e.key === ' '){ e.preventDefault(); $('#bbReveal').click(); }
    if (e.key === 'ArrowRight') advance();
  });
  render();
})();
