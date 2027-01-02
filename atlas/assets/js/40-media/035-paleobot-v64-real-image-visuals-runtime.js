// Extracted from paleobot_best_science_didactic_v66_7_speed_audited.html :: #paleobot-v64-real-image-visuals-runtime
(function(){
  'use strict';
  const EVENT_IMAGES = {
    nea_to_eur_asia:{
      title:'Neandertales y humanos modernos',
      note:'Registro fósil neandertal y señal genética compartida en Eurasia.'
    },
    den_to_melanesia:{
      title:'Denisova y Oceanía',
      note:'ADN antiguo y poblaciones actuales para discutir la señal denisovana.'
    },
    den_to_tibet:{
      title:'Adaptación en altura',
      note:'Meseta tibetana como contexto para EPAS1 y herencia adaptativa.'
    },
    nea_to_africa:{
      title:'Retorno hacia África',
      note:'Comparación de poblaciones y cautela ante inferencias genéticas indirectas.'
    },
    arcaic_afr_to_afr:{
      title:'África y linajes arcaicos',
      note:'La señal genética necesita contexto fósil: no se sabe qué población la dejó.'
    }
  };
  function esc(value){
    return String(value || '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  /* 02-01-2027: cada tarjeta muestra una flecha de donante a receptor, con anchura proporcional al porcentaje (1,5 px por
     punto: tono oscuro, mínimo; claro, máximo). Antes llevaba una lámina decorativa casi igual en las cinco, sin flecha
     alguna, aunque el texto de la vista hablara de flechas proporcionales. Los datos salen de INTROGRESSION_EVENTS. */
  const ESCALA_FLECHA = 1.5;
  function flecha(ev){
    const limpio = s => String(s || '').replace(/\n/g, ' ').replace(/\s*\[PROVISIONAL\]/, '');
    const nombre = s => esc(limpio(s)).replace('H. sapiens', '<i>H. sapiens</i>');
    const c = esc(ev.color || '#3d4d3c'), W = 320, x0 = 8, x1 = W - 8, p = 16;
    const tinta = c === '#c07800' ? '#8a5600' : c;   // ocre más oscuro en el texto, para que se lea sobre crema
    const maximo = ev.pct_max ? ev.pct_max * ESCALA_FLECHA : 0, cabeza = Math.max(8, maximo / 2 + 5), y = cabeza + 3;
    const banda = (ancho, op) => `<path d="M${x0} ${y - ancho / 2}H${x1 - p}V${y + ancho / 2}H${x0}Z" fill="${c}" fill-opacity="${op}"/>`;
    const cuerpo = maximo ? banda(maximo, .3) + banda(ev.pct_min * ESCALA_FLECHA, 1)
      : `<path d="M${x0} ${y}H${x1 - p}" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>`;
    const cifra = typeof introgCifra === 'function' ? introgCifra(ev) : '';
    return `<span class="introg-flecha"><span class="introg-extremos"><b style="color:${tinta}">${nombre(ev.from)}</b><b>${nombre(ev.to)}</b></span>
      <svg viewBox="0 0 ${W} ${y * 2}" aria-hidden="true" focusable="false">${cuerpo}<path d="M${x1 - p} ${y - cabeza}L${x1} ${y}L${x1 - p} ${y + cabeza}Z" fill="${c}"/></svg>
      <span class="introg-cifra">${esc(cifra)}${/\[PROVISIONAL\]/.test(ev.from) ? ' · <em>discutido</em>' : ''}</span></span>`;
  }
  function replaceIntrogVisual(){
    const wrap = document.querySelector('#view-introgresion .introg-svg-wrap');
    if (!wrap || wrap.dataset.pbV64RealImages === 'ready') return false;
    const events = Array.isArray(window.INTROGRESSION_EVENTS) ? window.INTROGRESSION_EVENTS : (typeof INTROGRESSION_EVENTS !== 'undefined' ? INTROGRESSION_EVENTS : []);
    const cards = (events.length ? events : Object.keys(EVENT_IMAGES).map(id => ({ id }))).map(ev => {
      const meta = EVENT_IMAGES[ev.id] || {};
      const title = meta.title || `${ev.from || 'Linaje'} -> ${String(ev.to || 'población').replace(/\n/g,' ')}`;
      const note = meta.note || (typeof introgCifra === 'function' && ev.pct_max !== undefined ? `${introgCifra(ev)} · ${introgFecha(ev)}` : '');
      return `<button type="button" class="introg-photo-card" data-introg-event="${esc(ev.id)}">
        ${flecha(ev)}
        <span class="introg-texto"><span>${esc(title)}</span>
        <small>${esc(note)}</small></span>
      </button>`;
    }).join('');
    wrap.setAttribute('role','group');
    wrap.setAttribute('aria-label','Cinco casos de introgresión: una flecha por caso, del donante al receptor');
    wrap.innerHTML = `<div class="introg-photo-grid">${cards}</div>`;
    wrap.dataset.pbV64RealImages = 'ready';
    updateEmptyPanelText();
    syncActiveCard();
    document.documentElement.dataset.paleobotV64RealImageVisuals = 'ready';
    return true;
  }
  function setSelectedEvent(id){
    try {
      if (typeof _introgState !== 'undefined') _introgState.selectedEvent = id;
    } catch(_error) { /* recuperable: suprimido intencionalmente */ }
    document.body.dataset.pbV64SelectedIntrog = id || '';
    syncActiveCard();
    const panel = document.getElementById('introgDetailPanel');
    try {
      if (panel && typeof _buildIntrogPanel === 'function') panel.innerHTML = _buildIntrogPanel();
    } catch(_error) { /* recuperable: suprimido intencionalmente */ }
    updateEmptyPanelText();
  }
  function syncActiveCard(){
    let selected = document.body.dataset.pbV64SelectedIntrog || '';
    try {
      if (!selected && typeof _introgState !== 'undefined') selected = _introgState.selectedEvent || '';
    } catch(_error) { /* recuperable: suprimido intencionalmente */ }
    document.querySelectorAll('.introg-photo-card[data-introg-event]').forEach(card => {
      const on = !!selected && card.dataset.introgEvent === selected;
      card.classList.toggle('active', on);
      card.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function updateEmptyPanelText(){
    const empty = document.querySelector('#introgDetailPanel .introg-panel-empty');
    if (!empty) return;
    empty.textContent = empty.textContent.replace('Pulse una flecha del diagrama', 'Seleccione una flecha del bloque');
  }
  function keepIntrogressionView(){
    const active = document.querySelector('.view-section.active, [data-view].active');
    const activeId = active?.id?.replace(/^view-/,'') || document.body.dataset.pbV50View || '';
    if (activeId === 'introgresion') return;
    if (window.PaleoBotV55Router?.activateView) {
      window.PaleoBotV55Router.activateView('introgresion', { scroll:false });
      window.setTimeout(() => {
        const wrap = document.querySelector('#view-introgresion .introg-svg-wrap');
        if (wrap) wrap.dataset.pbV64RealImages = '';
        replaceIntrogVisual();
        setSelectedEvent(document.body.dataset.pbV64SelectedIntrog || '');
      }, 80);
    }
  }
  document.addEventListener('click', event => {
    const card = event.target.closest?.('.introg-photo-card[data-introg-event]');
    if (!card) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    /* FIX (Claude 2026-06): delega en la API del núcleo, que sí actualiza el
       panel de detalle. Se eliminó keepIntrogressionView + pbV50Block='investigar'
       porque rebotaban al usuario de vuelta a introgresión e impedían regresar. */
    if (typeof window.selectIntrogEvent === 'function') {
      window.selectIntrogEvent(card.dataset.introgEvent || '');
    } else {
      setSelectedEvent(card.dataset.introgEvent || '');
    }
  }, true);
  const oldRender = window.renderIntrogressionView;
  if (typeof oldRender === 'function') {
    window.renderIntrogressionView = function(){
      const result = oldRender.apply(this, arguments);
      window.setTimeout(replaceIntrogVisual, 40);
      return result;
    };
  }
  document.addEventListener('paleobot:v55-viewchange', event => {
    if (event.detail?.view === 'introgresion') window.setTimeout(replaceIntrogVisual, 80);
  });
  document.addEventListener('paleobot:viewchange', event => {
    if (event.detail?.view === 'introgresion') window.setTimeout(replaceIntrogVisual, 80);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => window.setTimeout(replaceIntrogVisual, 300), { once:true });
  else window.setTimeout(replaceIntrogVisual, 300);
  window.PaleoBotV64RealImageVisuals = { replaceIntrogVisual };
})();
