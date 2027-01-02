(function(){
  'use strict';
  const page=(window.location.pathname.split('/').pop()||'index.html').toLowerCase();
  const routes={
    'cronologia.html':'timeline',
    'parentesco.html':'phylo',
    'evolucion.html':'phylo',
    'territorio.html':'map',
    'clima.html':'clima',
    'metodos.html':'datacion',
    'huellas.html':'map',
    'preguntas.html':'debates',
    'caso-naledi.html':'debates',
    'caso-sapiens.html':'debates',
    'huesos.html':'phylo',
    'herramientas.html':'datacion',
    'aula.html':'aula',
    'ficha.html':'timeline'
  };
  const view=routes[page]||'';
  const hrefAtlas='../index.html'+(view?'?view='+encodeURIComponent(view)+'#main-content':'');

  /* 06-12-2026 · Navegación común del recorrido (decisión de la titular: «Hay que mejorar los recorridos. Ahora son
     un poco caóticos. Añadir un botón de regreso»). Antes cada página tenía un botón de regreso con un nombre distinto
     («Volver», «Volver a la portada», «Volver al atlas», que llevaba al índice del recorrido), enlaces a la derecha
     sin criterio común, ningún «anterior / siguiente» y el enlace «Atlas completo» flotando sobre el contenido.
     Ahora, en todas las páginas: un único «Volver» (regresa a la página anterior del sitio; si se entró
     directamente, al índice del recorrido o a su portada), «Bloque n de 5» y una tira con los cinco bloques del índice
     (en el bloque 01, sus vistas: línea del tiempo, parentesco y fichas), «Índice» y «Atlas
     completo» en el mismo lugar de la barra, y «Anterior / Siguiente» al final. Los enlaces antiguos de la barra
     siguen en el documento, ocultos (integracion.css); ningún texto de contenido cambia. */
  // Los cinco bloques del índice (index.html); Parentesco y Fichas son vistas del bloque 01, como en el índice.
  const PASOS=[
    {f:'cronologia.html',t:'Cronología',sub:[{f:'cronologia.html',t:'Línea del tiempo'},{f:'evolucion.html',t:'Cómo funciona la evolución'},{f:'parentesco.html',t:'Parentesco'},{f:'ficha.html',t:'Fichas'}]},
    {f:'territorio.html',t:'Territorio'},
    {f:'clima.html',t:'Clima'},
    {f:'metodos.html',t:'Métodos',sub:[{f:'metodos.html',t:'Cómo lo sabemos'},{f:'huellas.html',t:'Huellas del mundo'},{f:'huesos.html',t:'Leer el movimiento'},{f:'herramientas.html',t:'Leer las herramientas'},{f:'preguntas.html',t:'Preguntas y dudas'},{f:'caso-naledi.html',t:'Caso: H. naledi'},{f:'caso-sapiens.html',t:'Caso: H. sapiens'}]},
    {f:'aula.html',t:'Aula'}
  ];
  const n=PASOS.findIndex(p=>p.f===page||(p.sub||[]).some(s=>s.f===page));
  const crear=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
  const enlace=(href,cls,txt)=>{const a=crear('a',cls,txt);a.href=href;return a;};
  const flecha='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 18l-6-6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const casa='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3.5 11 12 4l8.5 7M6 9.5V20h4.5v-5.5h3V20H18V9.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // Regreso: a la página anterior si se llegó desde este mismo sitio; si no, a su destino por defecto.
  function vieneDelSitio(){
    try{
      if(!document.referrer||history.length<2)return false;
      const r=new URL(document.referrer,location.href);
      return r.origin===location.origin&&r.href!==location.href;
    }catch(e){return false;}
  }
  // Si se ha saltado a un ancla de la propia página, history.back() solo desharía ese salto: se va a la página de origen.
  let saltoInterno=false;
  window.addEventListener('hashchange',()=>{saltoInterno=true;});
  function prepararVolver(a,destino){
    a.innerHTML=flecha+'<span>Volver</span>';
    a.setAttribute('href',destino);
    a.setAttribute('aria-label','Volver a la página anterior');
    a.classList.add('pb-volver');
    a.addEventListener('click',ev=>{if(!ev.defaultPrevented&&vieneDelSitio()){ev.preventDefault();ev.stopImmediatePropagation();if(saltoInterno)location.href=document.referrer;else history.back();}},true);
  }

  /* 31-12-2026 · Si se llega desde una sesión del curso del DEA (?curso=N), se ofrece volver a ella mientras dure la visita
     en esta pestaña. Se olvida al entrar de nuevo desde la portada. */
  const CLAVE_CURSO='pb-curso';
  let curso='';
  try{
    const q=new URLSearchParams(location.search).get('curso');
    // La portada no carga este archivo: se reconoce porque la visita viene de ella.
    if(!q&&/\/portada-estrato\.html(?:[?#]|$)/.test(document.referrer))sessionStorage.removeItem(CLAVE_CURSO);
    if(/^[1-6]$/.test(q||''))sessionStorage.setItem(CLAVE_CURSO,q);
    curso=sessionStorage.getItem(CLAVE_CURSO)||'';
  }catch(e){const m=/[?&]curso=([1-6])(?:&|$)/.exec(location.search);curso=m?m[1]:'';}
  if(!/^[1-6]$/.test(curso))curso='';
  function regresoCurso(){
    const c=crear('p','pb-curso');
    c.appendChild(enlace('../../dea/index.html#inicio/'+curso,'pb-curso-enlace','← Volver a la sesión '+curso+' del curso'));
    return c;
  }

  const barra=document.querySelector('.barra');
  if(barra){
    const volver=barra.querySelector('.volver');
    if(volver&&page==='index.html'){
      // El índice lleva siempre a la portada: con history.back() podía formarse un bucle bloque → índice → bloque.
      volver.innerHTML=casa+'<span>Inicio</span>';volver.setAttribute('aria-label','Inicio: volver a la portada de PaleoBot');volver.classList.add('pb-volver');
    }else if(volver)prepararVolver(volver,'index.html');
    // Rótulo central: bloque actual.
    const marca=barra.querySelector('.marca');
    if(marca&&n>=0){
      const paso=crear('span','pb-paso','Bloque '+(n+1)+' de '+PASOS.length);
      marca.insertBefore(paso,marca.firstChild);
      marca.insertBefore(document.createTextNode(' · '),paso.nextSibling);
    }
    // Derecha: siempre «Inicio» (portada) e «Índice» (salvo en el propio índice) y «Atlas completo».
    barra.classList.add('pb-barra-comun');
    const dcha=crear('nav','pb-barra-dcha');
    dcha.setAttribute('aria-label','Accesos del recorrido');
    if(page!=='index.html'){
      const ini=enlace('portada-estrato.html','pb-barra-enlace pb-barra-inicio');
      ini.innerHTML=casa+'<span>Inicio</span>';ini.setAttribute('aria-label','Inicio: volver a la portada de PaleoBot');
      dcha.appendChild(ini);
      dcha.appendChild(enlace('index.html','pb-barra-enlace','Índice'));
    }
    const ac=enlace(hrefAtlas,'pb-barra-enlace pb-barra-atlas','Atlas');
    ac.appendChild(crear('span','pb-barra-completo',' completo'));
    ac.setAttribute('aria-label','Abrir el atlas completo de PaleoBot');
    dcha.appendChild(ac);
    barra.appendChild(dcha);
    // La tira de bloques se fija justo debajo de la barra, mida lo que mida (la barra cambia con la letra).
    const medirBarra=()=>document.documentElement.style.setProperty('--pb-alto-barra',barra.offsetHeight+'px');
    medirBarra();
    if(window.ResizeObserver)new ResizeObserver(medirBarra).observe(barra);
    // Tira de bloques bajo la barra y, en el bloque 01, sus tres vistas.
    if(n>=0){
      const tira=crear('nav','pb-pasos');
      tira.setAttribute('aria-label','Bloques del recorrido');
      const ol=crear('ol');
      PASOS.forEach((p,i)=>{
        const li=crear('li');
        const a=enlace(p.f,'pb-paso-enlace');
        const num=crear('span','pb-paso-num',String(i+1));num.setAttribute('aria-hidden','true');a.appendChild(num);
        a.appendChild(crear('span','pb-paso-txt',p.t));
        if(i===n){a.setAttribute('aria-current',p.f===page?'page':'step');li.className='es-actual';}
        else if(n>=0&&i<n)li.className='es-hecho';
        li.appendChild(a);ol.appendChild(li);
      });
      tira.appendChild(ol);
      const actual=PASOS[n];
      if(actual&&actual.sub){
        const sub=crear('ul','pb-subvistas');
        sub.setAttribute('aria-label','Vistas del bloque '+actual.t);
        actual.sub.forEach(v=>{
          const li=crear('li');const a=enlace(v.f,'pb-subvista',v.t);
          if(v.f===page)a.setAttribute('aria-current','page');
          li.appendChild(a);sub.appendChild(li);
        });
        tira.appendChild(sub);
      }
      barra.insertAdjacentElement('afterend',tira);
    }
    if(curso)(document.querySelector('.pb-pasos')||barra).insertAdjacentElement('afterend',regresoCurso());
  }

  /* 06-12-2026 · En las páginas con barra, este script se carga justo después de la barra (sin «defer») para que la
     barra común y la tira de bloques existan antes del primer pintado: insertarlas después desplazaba la página
     (CLS 0,199 en escritorio). Lo que depende del resto del documento espera a que termine de leerse. */
  document.body.classList.add('pb-recorrido-esencial');
  /* 25-12-2026 (fase C) · Bloques visitados: solo en este navegador, para que el índice proponga por dónde seguir.
     No se envía nada; si el almacenamiento no está disponible, el índice funciona igual. */
  const CLAVE='pb-recorrido-visitados';
  function visitados(){try{const v=JSON.parse(localStorage.getItem(CLAVE)||'[]');return Array.isArray(v)?v:[];}catch(e){return [];}}
  function anotarVisita(){
    if(n<0||PASOS[n].f!==page)return; // abrir una ficha suelta no cuenta como haber visto la cronología
    try{const v=visitados();if(!v.includes(PASOS[n].f)){v.push(PASOS[n].f);localStorage.setItem(CLAVE,JSON.stringify(v));}}catch(e){/* sin almacenamiento */}
  }
  function pintarIndice(){
    const v=visitados();
    if(page!=='index.html'||!v.length)return;
    document.querySelectorAll('.parada[data-pagina]').forEach(li=>{
      if(!v.includes(li.dataset.pagina))return;
      li.classList.add('visitada');
      const r=li.querySelector('.parada-visto');if(r)r.hidden=false;
    });
    // «Aula» es para el profesorado: no se propone como siguiente parada.
    const sig=PASOS.slice(0,4).find(p=>!v.includes(p.f));
    const b=document.getElementById('ruta-empezar');
    const ART={'territorio.html':'el territorio','clima.html':'el clima','metodos.html':'los métodos'};
    if(b&&sig&&ART[sig.f]){b.href=sig.f;b.textContent='Continuar por '+ART[sig.f];}
    else if(b&&!sig)b.textContent='Repasar desde la cronología';
  }
  /* Contenido plegado (<details class="pb-plegable">): se abre si un enlace apunta a él o al imprimir. */
  function abrirDestino(){
    const id=decodeURIComponent(location.hash.slice(1));
    const e=id&&document.getElementById(id);
    if(!e)return;
    const d=e.closest('details.pb-plegable')||e.querySelector('details.pb-plegable');
    if(d&&!d.open){d.open=true;e.scrollIntoView();}
  }
  window.addEventListener('hashchange',abrirDestino);
  document.addEventListener('click',ev=>{const a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)abrirDestino();});
  window.addEventListener('beforeprint',()=>document.querySelectorAll('details').forEach(d=>{d.open=true;}));
  function alTerminar(){
    anotarVisita();
    pintarIndice();
    abrirDestino();
    /* Pie de página: anterior y siguiente. 31-12-2026 (D-8) · Antes se avanzaba por bloques: se saltaban Parentesco, Huellas,
       Huesos, Preguntas y los casos, y se acababa en Aula, que es para el profesorado. Ahora se recorren todas las vistas en el
       orden de la tira y se termina en el Repaso del curso. Las fichas y Aula quedan fuera de la secuencia. */
    if(barra&&n>=0){
      const pag=crear('nav','pb-pager');
      pag.setAttribute('aria-label','Página anterior y siguiente');
      const indice={f:'index.html',t:'Índice del recorrido'};
      const camino=[];
      PASOS.slice(0,4).forEach(p=>(p.sub||[p]).forEach(v=>{if(v.f!=='ficha.html')camino.push(v);}));
      const k=camino.findIndex(v=>v.f===page);
      const repaso={f:'../../dea/index.html#repaso',t:'Repaso: diez preguntas'};
      let ant=indice,sig=indice;
      if(k>=0){ant=k?camino[k-1]:indice;sig=camino[k+1]||repaso;}
      else if(page==='ficha.html'){ant=camino[0];sig={f:'territorio.html',t:'Territorio'};}
      const bloque=(p,dir)=>{
        const a=enlace(p.f,'pb-pager-'+dir);
        a.appendChild(crear('span','pb-pager-rotulo',dir==='ant'?'Anterior':'Siguiente'));
        a.appendChild(crear('span','pb-pager-titulo',p.t));
        return a;
      };
      pag.appendChild(bloque(ant,'ant'));
      pag.appendChild(bloque(sig,'sig'));
      const pie=document.querySelector('footer.pie');
      if(pie)pie.parentNode.insertBefore(pag,pie);else document.body.appendChild(pag);
      if(curso)pag.insertAdjacentElement('beforebegin',regresoCurso());
    }
    // «Atlas completo» flotante solo donde no hay barra (portada e introducción).
    if(!barra){
      const nav=document.createElement('nav');
      nav.className='pb-lab-nav';
      nav.setAttribute('aria-label','Atlas completo');
      const link=document.createElement('a');
      link.className='pb-lab-link';
      link.href=hrefAtlas;
      link.setAttribute('aria-label','Abrir el atlas completo de PaleoBot');
      link.innerHTML='<span>Atlas completo</span><span aria-hidden="true">→</span>';
      nav.appendChild(link);
      document.body.appendChild(nav);
    }
    // Letra agrandada (más de 20 px en la raíz): el enlace «Atlas completo» deja de ser fijo (integracion.css).
    const raiz=document.documentElement;
    const medirLetra=()=>raiz.classList.toggle('pb-letra-grande',parseFloat(getComputedStyle(raiz).fontSize)>20);
    medirLetra();
    if(window.MutationObserver) new MutationObserver(medirLetra).observe(raiz,{attributes:true,attributeFilter:['style']});
    window.addEventListener('resize',medirLetra);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',alTerminar);else alTerminar();
})();
