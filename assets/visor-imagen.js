/* Visor de imágenes (22-12-2026): convierte una <img> en un botón que la abre ampliada, con su pie, en un <dialog>.
   Lo usan el curso DEA (dea/dea.js) y las fichas del recorrido (atlas/recorrido/ficha.html). Sin red ni dependencias.
   Las copias locales miden 500 px o menos: ampliar no añade detalle, y el visor lo dice y enlaza el original.
   Uso: PBVisor.boton(img, { pie, licencia, licenciaUrl, fuente }) devuelve el botón, con la imagen dentro. */
(function () {
  'use strict';
  var dialogo = null, marco = null, pieVisor = null, enlace = null, abridor = null;

  function crear() {
    dialogo = document.createElement('dialog');
    dialogo.className = 'pb-visor';
    dialogo.setAttribute('aria-label', 'Imagen ampliada');
    var cerrar = document.createElement('button');
    cerrar.type = 'button'; cerrar.className = 'pb-visor-cerrar'; cerrar.textContent = 'Cerrar';
    cerrar.addEventListener('click', function () { dialogo.close(); });
    marco = document.createElement('img'); marco.decoding = 'async';
    pieVisor = document.createElement('p'); pieVisor.className = 'pb-visor-pie';
    var nota = document.createElement('p'); nota.className = 'pb-visor-nota';
    nota.appendChild(document.createTextNode('Copia local, de 500 px de ancho como máximo. '));
    enlace = document.createElement('a'); enlace.target = '_blank'; enlace.rel = 'noopener noreferrer';
    enlace.textContent = 'Ver el original en Wikimedia Commons (se abre en otra pestaña)';
    nota.appendChild(enlace);
    [cerrar, marco, pieVisor, nota].forEach(function (n) { dialogo.appendChild(n); });
    // Pulsar fuera del contenido (en el fondo) también cierra; Escape lo gestiona <dialog>.
    dialogo.addEventListener('click', function (e) { 
      var r = dialogo.getBoundingClientRect();
      if (e.target === dialogo && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dialogo.close();
    });
    dialogo.addEventListener('close', function () { if (abridor && abridor.isConnected) abridor.focus(); abridor = null; });
    document.body.appendChild(dialogo);
  }

  function boton(img, datos) {
    if (typeof HTMLDialogElement === 'undefined') return img; // navegador antiguo: la imagen queda como estaba
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'pb-ampliar';
    b.setAttribute('aria-label', 'Ampliar la imagen: ' + img.alt);
    b.setAttribute('aria-haspopup', 'dialog');
    b.appendChild(img);
    var rotulo = document.createElement('span');
    rotulo.className = 'pb-ampliar-rotulo'; rotulo.setAttribute('aria-hidden', 'true'); rotulo.textContent = 'Ampliar';
    b.appendChild(rotulo);
    b.addEventListener('click', function () {
      if (!dialogo) crear();
      abridor = b;
      marco.src = img.currentSrc || img.src; marco.alt = img.alt;
      marco.setAttribute('width', img.getAttribute('width')); marco.setAttribute('height', img.getAttribute('height'));
      pieVisor.textContent = datos.pie; enlace.href = datos.fuente;
      var lic = document.createElement('a'); lic.href = datos.licenciaUrl; lic.target = '_blank'; lic.rel = 'license noopener noreferrer';
      lic.textContent = datos.licencia; pieVisor.appendChild(lic);
      dialogo.showModal();
    });
    return b;
  }
  window.PBVisor = { boton: boton };
})();
