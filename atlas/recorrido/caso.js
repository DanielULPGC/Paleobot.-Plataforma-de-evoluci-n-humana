/* Caso para decidir (31-12-2026). Muestra las pruebas una a una según se responde. Sin este script, la página se lee completa.
   Las respuestas no se guardan ni se envían. */
(function(){
  'use strict';
  const $=s=>document.querySelector(s);
  const pruebas=[...document.querySelectorAll('.ca-prueba')]; // las pruebas y la pregunta final
  const total=pruebas.length-1, balance=$('#balance'), paso=$('#ca-paso'), res=$('#ca-res'), todo=$('#ca-todo');
  const NUM=['','una','dos','tres','cuatro','cinco','seis','siete','ocho'][total]||total;
  const voto=n=>{const e=$('input[name="'+n+'"]:checked');return e?e.value:'';};
  const texto=n=>{const e=$('input[name="'+n+'"]:checked');return e?e.parentElement.textContent.trim():'';};
  const mostrar=e=>e.classList.remove('ca-espera');
  const parrafo=t=>{const p=document.createElement('p');p.textContent=t;res.appendChild(p);};
  const avisar=t=>{paso.textContent=t;};

  pruebas.forEach(e=>e.classList.add('ca-espera'));
  balance.classList.add('ca-espera');
  todo.hidden=false;
  avisar('Responda primero qué opina. Después aparecerá la primera prueba. Sus respuestas no se guardan ni se envían.');

  function resumen(){
    res.textContent='';
    if(!voto('despues'))return;
    const a=voto('antes'), d=voto('despues'), c={e:0,n:0,o:0};
    for(let i=1;i<=total;i++){const v=voto('v'+i);if(v)c[v]++;}
    const n=c.e+c.n+c.o;
    if(a)parrafo(a===d?'Mantiene su opinión: «'+texto('despues')+'».':'Ha cambiado de opinión: de «'+texto('antes')+'» a «'+texto('despues')+'».');
    // Los rótulos se leen de la propia página: el guion sirve para cualquier caso con la misma estructura.
    const rot=v=>'«'+$('input[name="v1"][value="'+v+'"]').parentElement.textContent.trim()+'», '+c[v];
    if(n)parrafo('Así ha valorado las pruebas: '+rot('e')+'; '+rot('n')+'; '+rot('o')+'.');
    // Si la conclusión no se apoya en las pruebas que ha valorado, se le pregunta en qué la apoya. Sin decir quién acierta.
    const favor={s:'e',n:'o'}[d], contra={e:'o',o:'e'}[favor];
    if(favor&&n>2&&(c[favor]===0||c[contra]>c[favor])){
      const nom=v=>'«'+$('input[name="v1"][value="'+v+'"]').parentElement.textContent.trim()+'»';
      parrafo('Ha concluido «'+texto('despues')+'», pero '+(c[favor]===0?'no ha marcado ninguna prueba como '+nom(favor):'ha marcado más pruebas como '+nom(contra)+' que como '+nom(favor))+'. ¿En qué apoya su conclusión? «No lo sé» también es una respuesta válida.');
    }
    parrafo('¿Qué prueba ha pesado más en su respuesta? ¿Qué hallazgo le haría cambiarla?');
  }
  document.addEventListener('change',ev=>{
    const n=ev.target.name||'';
    if(n==='antes'){mostrar(pruebas[0]);if(pruebas[1].classList.contains('ca-espera'))avisar('Prueba 1 de '+total+'. Valórela para ver la siguiente.');}
    const m=/^v(\d)$/.exec(n);
    if(m){
      const i=+m[1], sig=pruebas[i];
      if(sig.classList.contains('ca-espera')){mostrar(sig);avisar(i<total?'Ya puede ver la prueba '+(i+1)+' de '+total+', más abajo.':'Ya ha visto las '+NUM+' pruebas. Queda la última pregunta, más abajo.');}
    }
    if(n==='despues'){mostrar(balance);todo.hidden=true;}
    resumen();
  });
  todo.addEventListener('click',()=>{
    pruebas.forEach(mostrar);mostrar(balance);
    avisar('Se muestran las '+NUM+' pruebas y el estado de la discusión.');
    todo.hidden=true;paso.tabIndex=-1;paso.focus();
  });
})();
