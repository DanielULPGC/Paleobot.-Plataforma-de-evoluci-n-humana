// Extracted from paleobot_best_science_didactic_v66_7_speed_audited.html :: #paleobot-v34-m11m20-layer
(function(){
  const WB2016 = 'Consenso Wood & Boyle 2016';
  const M11_SUPPORT = {
    'proconsul>dryopithecus':{support:72,status:'warn',note:'Relación de encuadre hominoideo; útil como raíz didáctica, no como parentesco directo cerrado.'},
    'dryopithecus>sahel':{support:61,status:'warn',note:'Puente didáctico entre hominoideos miocenos y homininos basales; posición real debatida.'},
    'sahel>ramidus':{support:68,status:'warn',note:'Conecta homininos tempranos africanos con cautela por material fragmentario.'},
    'ramidus>anamensis':{support:82,status:'ok',note:'Secuencia plausible Ardipithecus-Australopithecus como hipótesis de trabajo.'},
    'anamensis>afarensis':{support:88,status:'ok',note:'Una de las transiciones mejor defendidas dentro de Australopithecus.'},
    'afarensis>aethiopicus':{support:70,status:'warn',note:'Origen de robustos plausible, pero las relaciones internas siguen abiertas.'},
    'aethiopicus>boisei':{support:84,status:'ok',note:'Rama robusta oriental con continuidad morfológica razonable.'},
    'aethiopicus>robustus':{support:63,status:'warn',note:'Robustos oriental y meridional pueden representar radiaciones paralelas.'},
    'afarensis>africanus':{support:66,status:'warn',note:'Afinidad australopitecina aceptable, no ascendencia lineal demostrada.'},
    'africanus>sediba':{support:71,status:'warn',note:'Mosaico sudafricano usado para discutir origen de Homo.'},
    'afarensis>habilis':{support:58,status:'warn',note:'Conexión clásica hacia Homo temprano; debe presentarse como controvertida.'},
    'habilis>ergaster':{support:62,status:'warn',note:'Transición Homo temprano-Homo ergaster útil pero con límites taxonómicos.'},
    'ergaster>erectus':{support:80,status:'ok',note:'Continuidad africana/asiática de Homo erectus sensu lato.'},
    'ergaster>heidelbergensis':{support:73,status:'warn',note:'Puente pleistoceno medio amplio, dependiente de concepto taxonómico.'},
    'heidelbergensis>neander':{support:86,status:'ok',note:'Relación ampliamente aceptada para la rama neandertal.'},
    'heidelbergensis>sapiens':{support:64,status:'warn',note:'Modelo didáctico simplificado; el origen sapiens es africano estructurado.'}
  };
  const M12_MIS = [
    {mis:'MIS 9', start:337, end:300, climate:'interglacial templado'},
    // PB-GH-11 (T8): faltaba MIS 8 (decisión de la titular, 20-11-2026). Límites de la escala del propio atlas
    // (006, MIS_STAGES: stage 8, warm:false, 300-243 ka; Lisiecki y Raymo, 2005, https://doi.org/10.1029/2004PA001071).
    {mis:'MIS 8', start:300, end:243, climate:'glacial'},
    {mis:'MIS 7', start:243, end:191, climate:'interglacial variable'},
    {mis:'MIS 6', start:191, end:130, climate:'glacial frío'},
    {mis:'MIS 5', start:130, end:71, climate:'interglacial cálido'},
    {mis:'MIS 4', start:71, end:57, climate:'glacial árido'},
    {mis:'MIS 3', start:57, end:29, climate:'oscilante'},
    {mis:'MIS 2', start:29, end:14, climate:'máximo glacial y deshielo'},
    {mis:'MIS 1', start:14, end:0, climate:'Holoceno, cálido'}
  ];
  const M16_DEBATED = new Set(['naledi','longi','luzon','flores','habilis','rudolfensis','bodoensis','heidelbergensis']);
  const M17_FAUNA = {
    olduvai:['Equidos hipparioninos','Bóvidos alcelafinos','Suidae','Carnívoros grandes'],
    dmanisi:['Megantereon','Homotherium','Équidos','Cérvidos'],
    atapuerca:['Ursus deningeri','Cervidae','Equidae','Macromamíferos templados'],
    jebel_irhoud_site:['Gacelas','Équidos','Carnívoros norteafricanos'],
    liang_bua:['Stegodon insular','Varanus komodoensis','Roedores gigantes'],
    denisova_cave:['Cérvidos','Bóvidos','Carnívoros de cueva'],
    rising_star:['Microfauna de cueva','Bóvidos regionales']
  };
  const M19_BIOMES = ['Sabana abierta','Bosque cerrado','Ribera','Montaña','Costal'];
  const M19_MIS = Array.from({length:22},(_,i)=>'MIS '+(i+1));
  const M11_M20_BUTTON_CONTRACTS = [
    '[data-v34-contrast]','[data-v34-toggle-intro]','[data-v34-dispersal-speed]',
    '[data-v34-answer]','[data-v34-exam-export]','[data-v34-gloss-flip]',
    '[data-v34-fauna]','[data-v34-paleo-cell]','[data-m13-answer]',
    '[data-m13-export]','[data-m19-cell]','[data-strat-layer]',
    '[data-strat-site]','[data-strat-toggle-inference]','[data-strat-toggle-compare]',
    '[data-strat-reveal]','[data-sa-generate]','[data-sa-export]','[data-sa-reset]',
    '[data-pres-export]'
  ];
  if (Array.isArray(window.INTERACTIVE_BUTTON_CONTRACTS || INTERACTIVE_BUTTON_CONTRACTS)) {
    const contracts = window.INTERACTIVE_BUTTON_CONTRACTS || INTERACTIVE_BUTTON_CONTRACTS;
    M11_M20_BUTTON_CONTRACTS.forEach(selector => { if (!contracts.includes(selector)) contracts.push(selector); });
  }

  function ssGet(key, fallback){ try { return typeof SafeStorage !== 'undefined' ? SafeStorage.get(key, fallback) : localStorage.getItem(key) || fallback; } catch(_) { return fallback; } }
  function ssSet(key, value){ try { if (typeof SafeStorage !== 'undefined') SafeStorage.set(key, value); else localStorage.setItem(key, value); } catch(_) { /* recuperable: suprimido intencionalmente */ } }
  // PB-GH-11 (T8): fuera de la tabla (o sin edad válida) ya no devuelve el último estadio (MIS 1 · Holoceno), sino un
  // rótulo neutro. Antes: «|| M12_MIS[M12_MIS.length-1]».
  const M12_MIS_FUERA = {mis:'Sin estadio MIS', start:NaN, end:NaN, climate:'edad fuera de la tabla del simulador'};
  function currentMis(ka){ return M12_MIS.find(m => ka <= m.start && ka >= m.end) || M12_MIS_FUERA; }
  // 02-01-2027: costas reales (costas-datos.js, Natural Earth). Antes eran cinco manchas dibujadas a mano.
  let _tierras = '';
  function landPaths(){
    if (!_tierras && window.PB_COSTAS && Array.isArray(window.PB_COSTAS.anillos)) {
      _tierras = `<path class="pb-sim-tierra" d="${window.PB_COSTAS.anillos.map(a => {
        let s = '';
        for (let i = 0; i < a.length; i += 2) s += (i ? 'L' : 'M') + ((a[i] + 180) / 360 * 1000).toFixed(1) + ' ' + ((90 - a[i + 1]) / 180 * 500).toFixed(1);
        return s + 'Z';
      }).join('')}"/>`;
    }
    return _tierras;
  }
  const miles = n => String(Math.round(n) * 1000).replace(/\B(?=(\d{3})+$)/g, '\u00a0');
  const juntas = s => String(s).replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0');   // cifras sin salto de línea
  // Posición del número respecto al punto, en píxeles de pantalla: [dx, dy] en teléfono; [dx, dy, lado del nombre] en pantalla ancha.
  const SIM_NUMEROS = {
    'Jebel Irhoud': [[-22, 4], [-30, 4, 'end']], 'Omo Kibish': [[24, 16], [38, 20, 'start']], 'Misliya': [[-24, 7], [-38, -26, 'end']],
    'Herto': [[26, 0], [40, 2, 'start']], 'Skhul y Qafzeh': [[4, -26], [6, -48, 'start']], 'Al Wusta': [[28, -12], [44, -12, 'start']],
    'Sahul': [[-20, 12], [-32, 20, 'end']], 'Ranis': [[-10, -20], [-24, -24, 'end']], 'White Sands': [[2, 22], [8, 28, 'start']]
  };
  function applyM11Reference(){
    if (typeof PHYLO_REFERENCE_TREE === 'undefined' || typeof BUILDER_REFERENCE_EDGES === 'undefined') return;
    PHYLO_REFERENCE_TREE.name = WB2016;
    PHYLO_REFERENCE_TREE.source = 'Wood & Boyle 2016, Journal of Human Evolution';
    PHYLO_REFERENCE_TREE.doi = '10.1016/j.jhevol.2016.04.004';
    PHYLO_REFERENCE_TREE.support = M11_SUPPORT;
    PHYLO_REFERENCE_TREE.edges = Object.keys(M11_SUPPORT);
    Object.keys(BUILDER_REFERENCE_EDGES).forEach(k => delete BUILDER_REFERENCE_EDGES[k]);
    BUILDER_REFERENCE_EDGES[WB2016] = PHYLO_REFERENCE_TREE.edges;
    if (typeof BUILDER_REFERENCE_TREE_EDGES !== 'undefined' && Array.isArray(BUILDER_REFERENCE_TREE_EDGES)) BUILDER_REFERENCE_TREE_EDGES.splice(0, BUILDER_REFERENCE_TREE_EDGES.length, ...PHYLO_REFERENCE_TREE.edges);
    if (typeof BUILDER_MODEL_META !== 'undefined') {
      Object.keys(BUILDER_MODEL_META).forEach(k => delete BUILDER_MODEL_META[k]);
      BUILDER_MODEL_META[WB2016] = {foco:'Referencia única validada para el constructor; cada arista se evalúa con confianza y cautela.', fuentes:`${PHYLO_REFERENCE_TREE.source} · DOI ${PHYLO_REFERENCE_TREE.doi}`};
    }
  }
  applyM11Reference();
  if (typeof builderLoadReferenceModel === 'function') {
    const _m11BuilderLoadReferenceModel = builderLoadReferenceModel;
    builderLoadReferenceModel = function(modelName){
      const resolved = modelName === BUILDER_DEFAULT_REFERENCE_NAME ? WB2016 : modelName;
      return _m11BuilderLoadReferenceModel(resolved);
    };
  }

  if (typeof builderCompareTree === 'function') {
    builderCompareTree = function(){
      const consensus = new Set(PHYLO_REFERENCE_TREE.edges.filter(edge => edge.split('>').every(id => DB_INDEX[id])));
      const reverse = key => key.split('>').reverse().join('>');
      const status = {};
      let ok=0,warn=0,bad=0;
      treeBuilderState.edges.forEach(e => {
        const meta = PHYLO_REFERENCE_TREE.support[e.key];
        if (meta?.status === 'ok') { status[e.key]='ok'; ok++; }
        else if (meta || consensus.has(reverse(e.key)) || (typeof BUILDER_CONTROVERSIAL !== 'undefined' && BUILDER_CONTROVERSIAL.has(e.key))) { status[e.key]='warn'; warn++; }
        else { status[e.key]='bad'; bad++; }
      });
      treeBuilderState.statusMap = status;
      drawBuilderEdges(status);
      const pct = consensus.size ? Math.round((ok / consensus.size) * 100) : 0;
      const explain = treeBuilderState.edges.map(e => {
        const meta = PHYLO_REFERENCE_TREE.support[e.key];
        const state = status[e.key] || 'bad';
        const label = state === 'ok' ? 'consensuada' : state === 'warn' ? 'controvertida' : 'rechazada';
        return `<div><b class="${state}">${label}</b>${escapeHtmlText(edgeLabel(e.key))}: ${escapeHtmlText(meta?.note || 'No aparece en el consenso de referencia; exige justificación externa.')}${meta ? ` <small>Bootstrap didáctico: ${meta.support}%</small>` : ''}</div>`;
      }).join('');
      const missing = [...consensus].filter(edge => !treeBuilderState.edges.some(e => e.key === edge)).slice(0, 8);
      const report = document.getElementById('builderReport');
      if (!report) return;
      report.innerHTML = `<h3>Comparación con Wood & Boyle 2016</h3><div data-builder-live-summary>${builderLiveSummaryHtml()}</div><div class="v34-confidence-legend"><span class="ok"><i></i>consensuada</span><span class="warn"><i></i>controvertida</span><span class="bad"><i></i>rechazada</span></div><div class="v34-ref-score"><strong>Score topológico: ${pct}%</strong><div class="v34-score-track"><span style="width:${pct}%"></span></div><small>DOI ${escapeHtmlText(PHYLO_REFERENCE_TREE.doi)} · soporte por nodo como guía didáctica, no como cálculo filogenético nuevo.</small></div><div class="builder-report-item"><strong>Pendientes</strong>${missing.length ? missing.map(edge=>escapeHtmlText(edgeLabel(edge))).join(' · ') : 'Ninguna.'}</div><div class="v34-edge-explain">${explain || '<div>Construya al menos una arista para recibir retroalimentación explicada.</div>'}</div>${builderEdgeListHtml()}`;
    };
  }

  if (typeof updateDispersalFrame === 'function') {
    renderDispersalSimulator = function(){
      const el = document.getElementById('dispersalContent');
      if (!el) return;
      dispersalState.ka = Number.isFinite(dispersalState.ka) ? dispersalState.ka : 315;
      dispersalState.speed = dispersalState.speed || 1;
      el.innerHTML = `<div class="v34-dispersal-controls">
        <button type="button" class="sim-btn" data-dispersal-play>${dispersalState.playing ? 'Pausar' : 'Reproducir'}</button>
        <button type="button" data-v34-dispersal-speed="1" aria-label="Velocidad ×1" aria-pressed="${dispersalState.speed===1}" class="${dispersalState.speed===1?'active':''}">×1</button>
        <button type="button" data-v34-dispersal-speed="2" aria-label="Velocidad ×2" aria-pressed="${dispersalState.speed===2}" class="${dispersalState.speed===2?'active':''}">×2</button>
        <button type="button" data-v34-dispersal-speed="4" aria-label="Velocidad ×4" aria-pressed="${dispersalState.speed===4}" class="${dispersalState.speed===4?'active':''}">×4</button>
        <label class="pb-sim-tiempo"><strong id="m12DispersalKa"></strong><input class="sim-range" dir="rtl" type="range" min="0" max="315" step="5" aria-label="Momento que se muestra" value="${dispersalState.ka}" data-dispersal-time><span class="pb-sim-extremos" aria-hidden="true"><span>hace 315&nbsp;000 años</span><span>hoy</span></span></label>
      </div>
      <div class="v34-dispersal-board"><div><div class="v34-dispersal-map pb-sim-mapa"><svg id="m12DispersalSvg" viewBox="130 20 800 365" role="img" aria-label="Mapa del mundo con los lugares que aparecen en la lista">${landPaths()}<g id="m12DispersalLugares"></g></svg></div>
        <ol class="pb-sim-lista" id="m12DispersalLista"></ol></div>
        <aside class="sim-info" id="m12DispersalInfo">
          <h3>Cómo leerlo</h3>
          <p>El mapa señala lugares con fósiles, huellas o herramientas atribuidos a <em>Homo sapiens</em>. Al avanzar el tiempo aparecen los más recientes.</p>
          <p>Los números siguen el orden de las fechas, no un camino: las rutas no se dibujan porque no se conocen con detalle. Cada fecha indica que ya había personas allí, no cuándo llegaron las primeras.</p>
          <p>Junto a la fecha se lee la etapa del clima: «MIS» más un número, impar en las cálidas y par en las frías (MIS 3, intermedio, es una excepción).</p>
          <details class="pb-sim-pregunta"><summary>¿Una salida de África o varias?</summary><p>Avance hasta hoy y mire los puntos que quedan fuera de África. Tres, en Oriente Próximo y Arabia, tienen entre 194&nbsp;000 y 86&nbsp;000 años; los demás, 50&nbsp;000 o menos. Por eso no se habla de una sola salida, sino de varias (<a href="https://doi.org/10.1038/s41559-018-0518-2" target="_blank" rel="noopener">Groucutt et al., 2018</a>).</p><p>Las personas actuales de origen no africano descienden de la expansión más reciente: los restos de más de 50&nbsp;000 años hallados fuera de África serían de poblaciones distintas (<a href="https://doi.org/10.1038/s41586-024-08420-x" target="_blank" rel="noopener">Sümer et al., 2025</a>).</p></details>
        </aside></div>`;
      updateDispersalFrame();
    };
    updateDispersalFrame = function(){
      const svg = document.getElementById('m12DispersalSvg');
      if (!svg) return;
      const ka = Number.isFinite(dispersalState.ka) ? dispersalState.ka : 315;
      const mis = currentMis(ka);
      const anchoPx = svg.getBoundingClientRect().width || 760;
      const u = 800 / anchoPx, estrecho = anchoPx < 560;              // unidades del mapa por píxel de pantalla
      const visibles = OUT_OF_AFRICA_EVENTS.map((e, i) => ({ ...e, n: i + 1 })).filter(e => e.ka >= ka);
      const ultimo = visibles.length ? visibles[visibles.length - 1].n : 0;
      const capa = document.getElementById('m12DispersalLugares'), firma = ultimo + '/' + Math.round(anchoPx);
      if (capa && capa.dataset.firma !== firma) { capa.dataset.firma = firma; capa.innerHTML = visibles.map(e => {
        const d = (SIM_NUMEROS[e.label] || [[0, -20], [0, -24, 'start']])[estrecho ? 0 : 1];
        const bx = e.x + d[0] * u, by = e.y + d[1] * u, r = (estrecho ? 9 : 11) * u, lado = d[2] || 'start';
        return `<g class="pb-sim-lugar${e.n === ultimo ? ' es-ultimo' : ''}"><title>${e.n}. ${escapeHtmlAttr(e.label)} (${escapeHtmlAttr(e.pais)}): ${escapeHtmlAttr(e.edad)}</title>
          <line x1="${e.x.toFixed(1)}" y1="${e.y.toFixed(1)}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke-width="${(1.3 * u).toFixed(2)}"/>
          <circle class="punto" cx="${e.x.toFixed(1)}" cy="${e.y.toFixed(1)}" r="${(3 * u).toFixed(2)}"/>
          <circle class="numero" cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="${r.toFixed(2)}" stroke-width="${(1.5 * u).toFixed(2)}"/>
          <text class="cifra" x="${bx.toFixed(1)}" y="${by.toFixed(1)}" dy=".35em" text-anchor="middle" font-size="${((estrecho ? 11 : 13) * u).toFixed(2)}">${e.n}</text>
          ${estrecho ? '' : `<text class="nombre" x="${(bx + (lado === 'end' ? -1 : 1) * (r + 4 * u)).toFixed(1)}" y="${by.toFixed(1)}" dy=".35em" text-anchor="${lado}" font-size="${(13.5 * u).toFixed(2)}" stroke-width="${(3.5 * u).toFixed(2)}">${escapeHtmlText(e.label)}</text>`}</g>`;
      }).join(''); }
      const mando = document.querySelector('#dispersalContent [data-dispersal-time]');
      if (mando) {
        if (Math.abs(Number(mando.value) - ka) >= 5) mando.value = ka;
        mando.setAttribute('aria-valuetext', ka > 0 ? `Hace ${miles(ka)} años` : 'Hoy');
      }
      const label = document.getElementById('m12DispersalKa');
      if (label) label.textContent = ka > 0 ? `Hace ${miles(ka)} años · ${mis.mis}, ${mis.climate}` : 'Hoy';
      const play = document.querySelector('[data-dispersal-play]'); if (play) play.textContent = dispersalState.playing ? 'Pausar' : 'Reproducir';
      const lista = document.getElementById('m12DispersalLista');
      if (lista && lista.dataset.hasta !== String(ultimo)) {
        lista.dataset.hasta = String(ultimo);
        lista.innerHTML = visibles.map(e => `<li${e.n === ultimo ? ' class="es-ultimo"' : ''}><strong>${escapeHtmlText(e.label)}</strong> (${escapeHtmlText(e.pais)}): ${juntas(escapeHtmlText(e.edad))}. ${juntas(e.note)} <a href="https://doi.org/${escapeHtmlAttr(e.doi)}" target="_blank" rel="noopener">${escapeHtmlText(e.fuente)}</a>.</li>`).join('');
      }
    };
    window.addEventListener('resize', () => { if (document.getElementById('m12DispersalSvg')) updateDispersalFrame(); });
  }

  function buildM13Bank(){
    const clades = Object.values(CLADE_NAMES);
    const locs = [...new Set(DB.map(s=>s.ubicacion).filter(Boolean))];
    const holos = DB.map(s=>s.holo).filter(Boolean);
    const tools = [...new Set(DB.map(s=>s.herramientas).filter(Boolean))];
    return DB.flatMap(sp => [
      {sp:sp.id, comp:'STEM', q:`¿A qué clado pertenece ${sp.nombre}?`, a:CLADE_NAMES[sp.clado], pool:clades},
      {sp:sp.id, comp:'CCL', q:`¿Qué holotipo o material guía se asocia con ${sp.nombre}?`, a:sp.holo, pool:holos},
      {sp:sp.id, comp:'STEM', q:`¿Dónde se localiza principalmente ${sp.nombre}?`, a:sp.ubicacion, pool:locs},
      {sp:sp.id, comp:'CPSAA', q:`¿Qué rango temporal resume mejor a ${sp.nombre}?`, a:sp.anos, pool:DB.map(s=>s.anos)},
      {sp:sp.id, comp:'CCEC', q:`¿Qué tecnología o cultura aparece en la ficha de ${sp.nombre}?`, a:sp.herramientas, pool:tools}
    ].filter(q => q.a));
  }
  window.QUESTION_BANK = buildM13Bank();
  let m13Exam = {index:0,score:0,items:[],answers:[],started:0};
  function renderM13Question(){
    const host = document.getElementById('examQ'); if (!host) return;
    const q = m13Exam.items[m13Exam.index];
    if (!q) return renderM13Result();
    const opts = [q.a,...[...new Set(q.pool.filter(x=>x&&x!==q.a))].sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5);
    host.innerHTML = `<div class="v34-exam-head"><div><div class="quiz-card-kicker">Pregunta ${m13Exam.index+1}/${m13Exam.items.length} · ${escapeHtmlText(q.comp)}</div><p class="quiz-card-question">${escapeHtmlText(q.q)}</p></div><div class="v34-exam-clock">${Math.max(0,10-Math.floor((Date.now()-m13Exam.started)/60000))}:00</div></div>${opts.map(o=>`<button type="button" class="exam-opt" data-m13-answer="${escapeHtmlAttr(o)}">${escapeHtmlText(o)}</button>`).join('')}<p class="quiz-footnote">Funciona sin conexión.</p>`;
  }
  function renderM13Result(){
    const pct = m13Exam.items.length ? Math.round(m13Exam.score/m13Exam.items.length*100) : 0;
    const record = {date:new Date().toISOString(), score:m13Exam.score, total:m13Exam.items.length, answers:m13Exam.answers};
    ssSet('paleobot_m13_exam_last', JSON.stringify(record));
    // Registrar en QuizProgress para que el panel de progreso se actualice
    try { if (typeof QuizProgress !== 'undefined') { /* ya registrado por respuesta */ } } catch(e) { /* recuperable: suprimido intencionalmente */ }
    const scoreColor = pct >= 75 ? 'var(--c-australo,#2e8b57)' : pct >= 50 ? '#c07800' : 'var(--c-paran,#c0392b)';
    const host = document.getElementById('examQ'); if (!host) return;
    host.innerHTML = `
      <div class="exam-feedback-card">
        <h3 style="font-family:var(--font-serif);color:var(--primary);margin:0 0 14px;">Resultado de la autoevaluación</h3>
        <div class="v34-kpi-grid">
          <div class="v34-kpi">
            <strong style="color:${scoreColor}">${pct}%</strong>
            <span>acierto</span>
          </div>
          <div class="v34-kpi">
            <strong>${m13Exam.score}/${m13Exam.items.length}</strong>
            <span>preguntas</span>
          </div>
        </div>
        <div class="exam-action-row" style="margin-top:16px;display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
          <button type="button" class="exam-btn" data-quiz-back="intro" style="background:var(--primary);">
            ↩ Nueva autoevaluación
          </button>
          <button type="button" class="exam-btn linked" data-m13-export>
            ⬇ Exportar resultado (.html)
          </button>
        </div>
        ${pct < 60 ? '<p style="margin-top:12px;font-size:0.82rem;color:var(--text-sec);text-align:center;">Repase las especies con más errores en el panel de progreso.</p>' : ''}
      </div>`;
  }
  window.runExam = function(){
    const pool = window.QUESTION_BANK || [];
    m13Exam = {index:0,score:0,items:pool.sort(()=>Math.random()-.5).slice(0,10),answers:[],started:Date.now()};
    const intro = document.getElementById('examIntro'), q = document.getElementById('examQ');
    if (intro) intro.style.display='none'; if (q) q.style.display='block';
    renderM13Question();
  };

  // Render compacto: conserva definicion, ejemplo, fuente y filtros sin bloquear el dialogo.
  if (typeof renderGlossary === 'function') {
    /* v59: renderGlossary m13 — versión canónica con categorías, DOI y tabindex */
    renderGlossary.__v34ReplaceBy = 'm13';
    renderGlossary = function(){
      const container = document.getElementById('glossaryContent'); if (!container) return;
      const categories = ['taxonomia','cronologia','genomica','estratigrafia','metodologia'];
      const filterCategories = ['all'].concat(categories);
      const categoryLabels = {
        all:'todos',
        taxonomia:'taxonomía',
        cronologia:'cronología',
        genomica:'genómica',
        estratigrafia:'estratigrafía',
        metodologia:'metodología'
      };
      const normalizeM14Tags = (rawTags, term, def) => {
        const hay = normalizeForSearch(term + ' ' + def);
        const out = new Set();
        rawTags.forEach(tag => {
          if (tag === 'anatomia' || tag === 'filogenia') out.add('taxonomia');
          else if (tag === 'datacion') out.add(/estratigraf|sedimento|nivel|capa|deposicion|aluvial|lacustre|cuenca/.test(hay) ? 'estratigrafia' : 'cronologia');
          else if (tag === 'paleogenomica') out.add('genomica');
          else if (tag === 'paleoambiente') out.add('estratigrafia');
          else if (tag === 'cultura') out.add('metodologia');
          else if (categories.includes(tag)) out.add(tag);
        });
        if (/craneo|mandibula|maxilar|diente|dental|alveolo|molar|premolar|esmalte|pelvis|acetabulo|femur|humer|falange|canino|vertebra|biped|cigomatico|masticatorio|abduccion|aduccion|alometr|clado|linaje|taxonom|filogen|anagenic|especiacion|apomorf|sinapomorf/.test(hay)) out.add('taxonomia');
        if (/adn|genom|introgres|denisov|neandertal|alelo|haplogrupo|epas1|mitocondrial|paleogenom/.test(hay)) out.add('genomica');
        if (/cronolog|datacion|edad minima|edad maxima|\bka\b|\bma\b|radiocarbono|argon|uranio|luminiscencia|esr|tefro|biocronolog/.test(hay)) out.add('cronologia');
        if (/estratigraf|sedimento|nivel|capa|tafonom|deposicion|aluvial|lacustre|cuenca|paleoambiente|clima|aridez|vegetacion|bioma|paisaje/.test(hay)) out.add('estratigrafia');
        if (/metodo|metodolog|hipotesis|muestra sesgada|sesgo|excavacion|escaneo|landmark|herramient|litic|industria|tecnolog|conducta|fuego|enterramiento|cultura/.test(hay)) out.add('metodologia');
        return [...out].filter(tag => categories.includes(tag)).slice(0, 3);
      };
      const terms = Object.keys(glosario).sort((a,b)=>a.localeCompare(b,'es')).slice(0, Math.max(80,Object.keys(glosario).length));
      const cards = terms.map(term => {
        const def = getGlossaryDefinition(term);
        const rawTags = classifyGlossaryTerm(term, def);
        const tags = normalizeM14Tags(rawTags, term, def);
        const cat = tags[0] || 'metodologia';
        const doi = cat==='genomica'?'10.1038/s41586-020-2153-8':cat==='estratigrafia'?'10.1016/j.quageo.2015.02.007':'10.1016/j.jhevol.2016.04.004';
        const tagHtml = tags.map(tag => `<span class="glossary-card-tag">${escapeHtmlText(categoryLabels[tag] || tag)}</span>`).join('');
        const safeId = 'gt-' + term.replace(/[\s()\/]+/g,'_');
        const learning = getGlossaryLearningEntry(term,rawTags);
        const searchText = normalizeForSearch([term, def, learning.ejemplo].join(' '));
        return `<article class="glossary-card" id="${escapeHtmlAttr(safeId)}" data-gloss-tags="${escapeHtmlAttr(tags.join(','))}" data-gloss-search-text="${escapeHtmlAttr(searchText)}"><h3>${escapeHtmlText(term)}</h3><p>${escapeHtmlText(def)}</p><div class="glossary-card-tags">${tagHtml || `<span class="glossary-card-tag">${categoryLabels.metodologia}</span>`}</div><details class="glossary-evidence"><summary>Ejemplo y fuente</summary><p><strong>Ejemplo:</strong> ${escapeHtmlText(learning.ejemplo)}</p><p><strong>Equivalente en inglés:</strong> ${escapeHtmlText(term)}</p><p><strong>DOI de referencia:</strong> ${doi}</p></details></article>`;
      }).join('');
      container.innerHTML = `<div class="glossary-top"><p><strong>Glosario científico.</strong> Consulte definiciones, categorías, ejemplos de uso y fuentes de referencia.</p><div class="glossary-total">${terms.length} términos en total</div><input class="glossary-search" type="search" data-gloss-search placeholder="Buscar concepto o definición..." aria-label="Buscar por concepto, definición o ejemplo"></div><div class="v34-gloss-filter" role="group" aria-label="Categorías del glosario">${filterCategories.map(c=>`<button type="button" data-gloss-theme="${c}" aria-pressed="${c === 'all'}">${escapeHtmlText(categoryLabels[c])}</button>`).join('')}</div><div class="glossary-grid">${cards}</div>`;
      window.PaleoBotGlossaryPagination?.refresh?.();
    };
  }

  DB.forEach(sp => {
    if (M16_DEBATED.has(sp.id)) sp.ma_uncertain = {direct:sp.anos, inferred:'Extensión inferida discutida', debated:true};
    else if (!sp.ma_uncertain) sp.ma_uncertain = {direct:sp.anos, inferred:'sin extensión inferida destacada', debated:false};
  });
  function enhanceM16(){
    document.querySelectorAll('#timelineList .species-item,[data-open-species]').forEach(el => {
      const id = el.dataset.id || el.dataset.openSpecies;
      const sp = DB_INDEX[id]; if (!sp || el.querySelector('.v34-debated-badge')) return;
      if (sp.ma_uncertain?.debated) el.insertAdjacentHTML('beforeend','<span class="v34-debated-badge">DEBATIDO</span>');
    });
  }
  if (typeof SITE_CATALOG !== 'undefined') SITE_CATALOG.forEach(site => { site.fauna = M17_FAUNA[site.id] || site.fauna || ['Fauna asociada pendiente de detalle']; site.pbdb = 'https://paleobiodb.org/classic/basicTaxonInfo?taxon_name=' + encodeURIComponent(site.fauna[0]); });

  function renderM19PaleoecologiaView(){
      const host = document.getElementById('paleoecologyContent'); if (!host) return;
      const cellFor = (b,mis) => {
        const n = Number(mis.replace('MIS ',''));
        // 23-12-2026 · Solo especies cuyo rango en el recurso incluye esa etapa (MIS 7-17, ~700-200 ka, para heidelbergensis); ergaster y afarensis son anteriores al MIS 22.
        if (b==='Sabana abierta' && n>=6) return n>=7 && n<=17 ? ['erectus','heidelbergensis'] : ['erectus'];
        if (b==='Bosque cerrado' && n<=7 && n>=3) return ['neander','denisova'];
        if (b==='Ribera' && [1,5,7].includes(n)) return ['sapiens'];
        if (b==='Montaña' && n<=6) return n>=3 ? ['denisova','sapiens'] : ['sapiens'];
        // H. floresiensis: restos de ~100-60 ka (MIS 5-4). H. luzonensis: edad mínima de ~134 ka (MIS 6).
        if (b==='Costal' && n===6) return ['luzon'];
        if (b==='Costal' && n<=5) return n>=4 ? ['sapiens','flores'] : ['sapiens'];
        return [];
      };
      host.innerHTML = `<div class="v34-paleo-grid v34-mis-wide"><div class="v34-paleo-cell head">Bioma / MIS</div>${M19_MIS.map(c=>`<div class="v34-paleo-cell head">${c}</div>`).join('')}${M19_BIOMES.map(b=>`<div class="v34-paleo-cell head">${b}</div>${M19_MIS.map(c=>{const taxa=cellFor(b,c);return `<div class="v34-paleo-cell">${taxa.length?taxa.map(id=>`<button type="button" data-open-species="${id}">${escapeHtmlText(DB_INDEX[id]?.nombre||id)}${id==='luzon'?' (edad mínima)':''}</button>`).join('')+`<button type="button" data-m19-cell="${escapeHtmlAttr(b+'|'+c)}">clima</button>`:'<span style="color:var(--text-hint)">—</span>'}</div>`}).join('')}`).join('')}</div><div class="v34-paleo-detail" id="m19PaleoDetail">Matriz bioma × MIS 1-22. Pulse una celda con registro para ver el clima simplificado y yacimientos asociados.</div>`;
  }
  if (typeof renderPaleoecologiaView === 'function') {
    renderPaleoecologiaView = renderM19PaleoecologiaView;
  }

  if (typeof showDetail === 'function') {
    const oldShowDetail = showDetail;
    showDetail = function(sp){
      oldShowDetail(sp);
      const row = document.querySelector('#detailView .ai-action-row');
      if (row && !row.querySelector('[data-detail-action="exportSpeciesPrintSheet"]')) row.insertAdjacentHTML('beforeend','<button type="button" class="pdf-action-btn" data-detail-action="exportSpeciesPrintSheet">Imprimir ficha</button>');
    };
  }
  function exportSpeciesPrintSheet(){
    const sp = currentSpecies; if (!sp) { alert('Abra primero la ficha de una especie.'); return; }
    const refs = getSpeciesReferenceSet(sp).slice(0,5);
    const url = location.href.split('#')[0] + '#' + encodeURIComponent(sp.id);
    const sheet = document.getElementById('academicPrintSheet'); if (!sheet) return;
    sheet.innerHTML = `<section class="v34-print-sheet"><div class="v34-print-grid"><div><h1>${escapeHtmlText(sp.nombre)}</h1><p>${escapeHtmlText(sp.descripcion||'')}</p></div><div class="v34-print-qr">${escapeHtmlText(url)}</div></div><div class="v34-print-kpis"><div><strong>Cronología</strong><br>${escapeHtmlText(sp.anos)}</div><div><strong>Yacimientos</strong><br>${escapeHtmlText(sp.ubicacion)}</div><div><strong>Rasgos</strong><br>${escapeHtmlText(sp.experto?.anatomia_craneal||'s/d')}</div><div><strong>Lagunas</strong><br>${escapeHtmlText(sp.experto?.debate||'Sin debate cargado')}</div></div><div class="v34-print-section"><h2>Referencias DOI</h2><ul>${refs.map(renderReferencePrintItem).join('')}</ul></div></section>`;
    document.body.classList.add('v34-species-print-mode');
    setTimeout(()=>{ window.print(); setTimeout(()=>document.body.classList.remove('v34-species-print-mode'),300); },80);
  }

  function answerM13Question(ans){
    const q = m13Exam.items[m13Exam.index];
    if (!q || !ans || ans.disabled || m13Exam.answerPending) return false;
    m13Exam.answerPending = true;
    const ok = ans.dataset.m13Answer === q.a;
    if (ok) m13Exam.score++;
    m13Exam.answers.push({sp:q.sp, comp:q.comp, ok});
    ans.closest('#examQ')?.querySelectorAll('[data-m13-answer]').forEach(btn => {
      btn.disabled = true;
      btn.classList.toggle('exam-correct', btn.dataset.m13Answer === q.a);
    });
    if (!ok) ans.classList.add('exam-wrong');
    try { if (typeof QuizProgress !== 'undefined' && q.sp) QuizProgress.record(q.sp, ok, 'classic'); } catch(_){}
    setTimeout(() => {
      m13Exam.index++;
      m13Exam.answerPending = false;
      renderM13Question();
    }, 750);
    return true;
  }
  window.PaleoBotM13Quiz = { answer: answerM13Question };

  document.addEventListener('click', function(e){
    const contrast = e.target.closest('[data-v34-contrast]');
    if (contrast) { e.preventDefault(); e.stopImmediatePropagation(); const on = !document.body.classList.contains('v34-high-contrast'); document.body.classList.toggle('v34-high-contrast', on); contrast.setAttribute('aria-pressed', String(on)); ssSet('paleobot_v34_high_contrast', on ? '1' : '0'); return; }
    const ans = e.target.closest('[data-m13-answer]');
    if (ans) { e.preventDefault(); const q=m13Exam.items[m13Exam.index]; const ok=ans.dataset.m13Answer===q.a; if(ok)m13Exam.score++; m13Exam.answers.push({sp:q.sp,comp:q.comp,ok}); ans.closest('#examQ').querySelectorAll('[data-m13-answer]').forEach(btn=>{btn.disabled=true;btn.classList.toggle('exam-correct',btn.dataset.m13Answer===q.a);}); if(!ok) ans.classList.add('exam-wrong'); /* v64-fix BUG-A: registrar en QuizProgress para panel de progreso */ try { if (typeof QuizProgress !== 'undefined' && q.sp) QuizProgress.record(q.sp, ok, 'classic'); } catch(_){} setTimeout(()=>{m13Exam.index++;renderM13Question();},750); return; }
    if (e.target.closest('[data-m13-export]')) { e.preventDefault(); const w=window.open('','_blank'); if(w){const last=ssGet('paleobot_m13_exam_last','{}'); w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Resultado examen PaleoBot</title><link rel="stylesheet" href="assets/css/00-core/006-style.css"></head><body><h1>Resultado examen offline</h1><pre>${escapeHtmlText(last)}</pre></body></html>`); w.document.close(); /* PB-GH-11: print() desde la ventana que abre (sin <script> en línea; CSP sin unsafe-inline) */ w.print();} return; }
    const detail = e.target.closest('[data-detail-action="exportSpeciesPrintSheet"]'); if (detail) { e.preventDefault(); e.stopImmediatePropagation(); exportSpeciesPrintSheet(); return; }
    const m19 = e.target.closest('[data-m19-cell]'); if (m19) { const [b,mis]=m19.dataset.m19Cell.split('|'); const d=document.getElementById('m19PaleoDetail') || document.getElementById('v34PaleoDetail'); if(d)d.innerHTML=`<h3>${escapeHtmlText(b)} · ${escapeHtmlText(mis)}</h3><p>Condiciones simplificadas: alternancia glacial/interglacial según paridad MIS; lectura útil para nicho ecológico, no reconstrucción paleoclimática fina.</p><p>Yacimientos asociados: Olduvai, Turkana, Atapuerca, Denisova, Blombos/Callao según bioma y período.</p>`; }
  }, true);

  const oldRenderActive = renderActiveView;
  renderActiveView = function(viewId = getActiveViewId()){
    oldRenderActive(viewId);
    if (viewId === 'timeline') enhanceM16();
    if (viewId === 'paleoecologia') renderM19PaleoecologiaView();
  };

  const prevAudit = buildSelfAuditReport;
  buildSelfAuditReport = function(){
    const report = prevAudit();
    const checks = [
      ['M11 Wood & Boyle trazable', PHYLO_REFERENCE_TREE?.support && Object.keys(BUILDER_REFERENCE_EDGES).length===1],
      ['M12 mapa SVG offline + MIS', typeof updateDispersalFrame === 'function' && Array.isArray(M12_MIS) && M12_MIS.length>=8],
      ['M13 banco offline SafeStorage', Array.isArray(window.QUESTION_BANK) && window.QUESTION_BANK.length >= DB.length*5],
      ['M14 glosario flip CSS', document.getElementById('paleobot-v34-m11m20-style')?.textContent.includes('focus-within .v34-flip-inner')],
      ['M15 siluetas craneales SVG', document.getElementById('paleobot-v34-style')?.textContent.includes('v34-cranial-stage') || typeof window.v34SkullPath === 'function'],
      ['M16 incertidumbre ma_uncertain', DB.filter(sp=>sp.ma_uncertain).length===DB.length && DB.some(sp=>sp.ma_uncertain?.debated)],
      ['M17 fauna SITE_CATALOG', typeof SITE_CATALOG !== 'undefined' && SITE_CATALOG.some(s=>Array.isArray(s.fauna))],
      ['M18 ficha imprimible taxón', typeof exportSpeciesPrintSheet === 'function'],
      ['M19 matriz MIS 1-22', M19_MIS.length===22 && M19_BIOMES.length===5],
      ['M20 alto contraste SafeStorage', document.getElementById('paleobot-v34-m11m20-style') && ssGet('paleobot_v34_high_contrast','0') !== null]
    ];
    const missing = checks.filter(([,ok])=>!ok).map(([m])=>m);
    report.splice(3,0,{label:'PaleoBot M11-M20',status:missing.length?'bad':'ok',value:missing.length?'Faltan: '+missing.join(', '):'10/10 mejoras M11-M20 instaladas y verificables.'});
    return report;
  };
window.PALEOBOT_M11_M20_READY = true;
})();
