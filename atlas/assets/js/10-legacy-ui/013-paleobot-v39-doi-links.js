// Extracted from paleobot_best_science_didactic_v66_7_speed_audited.html :: #paleobot-v39-doi-links
(function(){
  function normalizeDoiUrl(href){
    const value = String(href || '').trim();
    if (!value) return '';
    if (/^https:\/\/doi\.org\//i.test(value)) return value;
    if (/^http:\/\/doi\.org\//i.test(value)) return value.replace(/^http:/i, 'https:');
    if (/^10\.\d{4,9}\//i.test(value)) return 'https://doi.org/' + encodeURIComponent(value).replace(/%2F/gi, '/');
    return value;
  }
  function openDoi(url){
    const target = normalizeDoiUrl(url);
    if (!target || !/^https:\/\/doi\.org\//i.test(target)) return false;
    // PB-GH-11: enlace temporal con rel="noopener noreferrer" en lugar de window.open,
    // para que la página externa nunca reciba acceso a window.opener.
    const a = document.createElement('a');
    a.href = target;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.hidden = true;
    a.dataset.pbDoiTmp = '1';
    document.body.appendChild(a);
    a.click();
    a.remove();
    return true;
  }
  function installDoiLinks(){
    if (document.body.dataset.v39DoiLinks === 'ready') return;
    document.body.dataset.v39DoiLinks = 'ready';
    document.addEventListener('click', function(e){
      const link = e.target.closest('a[href*="doi.org"], .bib-doi-link[href]');
      if (!link || link.dataset.pbDoiTmp) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      openDoi(link.getAttribute('href'));
    }, true);
  }
  function normalizeRenderedDoiLinks(){
    document.querySelectorAll('a[href*="doi.org"], .bib-doi-link[href]').forEach(link => {
      const href = normalizeDoiUrl(link.getAttribute('href'));
      if (href) link.setAttribute('href', href);
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      link.dataset.doiOpen = 'external';
    });
  }
  document.addEventListener('paleobot:bibliography-rendered', normalizeRenderedDoiLinks);
  installDoiLinks();
  normalizeRenderedDoiLinks();
  const oldApply = window.PaleoBotV38Bibliography?.applyBibliographyFilters;
  if (typeof oldApply === 'function' && !oldApply.__v39DoiWrapped) {
    window.PaleoBotV38Bibliography.applyBibliographyFilters = function(){
      const result = oldApply.apply(this, arguments);
      normalizeRenderedDoiLinks();
      return result;
    };
    window.PaleoBotV38Bibliography.applyBibliographyFilters.__v39DoiWrapped = true;
  }
  window.PaleoBotV39DoiLinks = { openDoi, normalizeRenderedDoiLinks };
})();
