const AGENDA_DATA=[
  [
    "Fac. Ciencias Sociales",
    "Taller",
    [
      "Métodos",
      "Vida digital"
    ],
    "Interpretar sin miedo",
    "Taller de interpretación estadística con Sustancia.",
    "sustancia"
  ],
  [
    "Fac. Ciencias Sociales",
    "Recorrido",
    [
      "Territorio",
      "Métodos"
    ],
    "La ciudad hostil",
    "Propuesta de recorrido para discutir materialidad y exclusión urbana.",
    "arq"
  ],
  [
    "Fac. Ciencias Sociales",
    "Conversatorio",
    [
      "Democracia",
      "Vida digital"
    ],
    "Votar en la era del algoritmo",
    "Encuentro propuesto sobre tecnopopulismo, afectos digitales y representación política.",
    "tecno"
  ],
  [
    "Fac. Ciencias Sociales",
    "Conversatorio",
    [
      "Territorio",
      "Interdisciplinariedad"
    ],
    "Defender la tierra",
    "Mesa propuesta sobre derechos y territorio.",
    "bosque"
  ],
  [
    "Fac. Ciencias Sociales",
    "Lanzamiento",
    [
      "Métodos",
      "Interdisciplinariedad"
    ],
    "Presentación del piloto Vitrina",
    "Instancia propuesta de intercambio de resultados del piloto.",
    null
  ],
  [
    "Fac. Ciencias Sociales",
    "Congreso",
    [
      "Métodos",
      "Interdisciplinariedad"
    ],
    "Congreso Estudiantil de Sociología Interdisciplinaria",
    "Ejemplo de articulación entre investigación y comunidad.",
    null
  ],
  [
    "Instituto de Filosofía",
    "Coloquio",
    [
      "Cultura y pensamiento",
      "Interdisciplinariedad"
    ],
    "Coloquio de filosofía",
    "Ejemplo de encuentro de discusión de investigación.",
    null
  ],
  [
    "IDEA",
    "Seminario",
    [
      "Democracia",
      "Interdisciplinariedad"
    ],
    "Seminario de investigación",
    "Ejemplo de seminario interdisciplinario.",
    null
  ],
  [
    "Fac. Ciencias Sociales",
    "Defensa",
    [
      "Métodos"
    ],
    "Defensas de grado",
    "Ejemplo de registro de defensas públicas cuando sean anunciadas.",
    null
  ],
  [
    "Multi-unidad",
    "Conferencia",
    [
      "Cultura y pensamiento",
      "Interdisciplinariedad"
    ],
    "Humanidades digitales",
    "Propuesta de conferencia interuniversitaria.",
    null
  ]
];
(function agendaInit(){
 const params=new URLSearchParams(location.search),lang=['es','en','pt'].includes(params.get('lang'))?params.get('lang'):'es';
 document.documentElement.lang=lang;
 try{document.documentElement.dataset.theme=localStorage.getItem('vitrina-theme')||'dark';}catch(e){}
 const strings={es:['Volver a Vitrina','Agenda UAH','Una sola puerta a la vida académica.','Explora por intereses, unidades y tipos de encuentro, no solo por carrera.','Prototipo histórico · ejemplos y propuestas sin confirmación. No constituyen una cartelera oficial ni tienen fecha o participación confirmadas.','Unidad académica','Tipo de evento','Interés temático','Todos','propuestas','Sin resultados para estos filtros.','Pieza relacionada','¿Organizas un encuentro?','El canal federado de carga y validación aún no está habilitado.','Contenido de ejemplo en español.'],en:['Back to Vitrina','UAH agenda','One gateway to academic life.','Explore by topics, units and event types, not only your programme.','Historical prototype · illustrative proposals, not confirmed or official events.','Academic unit','Event type','Topic','All','proposals','No matching proposals.','Related piece','Organising an event?','The federated submission and approval workflow is not live yet.','Example content in Spanish.'],pt:['Voltar à Vitrina','Agenda UAH','Uma porta para a vida acadêmica.','Explore por temas, unidades e tipos de encontro.','Protótipo histórico · exemplos e propostas sem confirmação; não é uma agenda oficial.','Unidade acadêmica','Tipo de evento','Tema','Todos','propostas','Nenhuma proposta encontrada.','Peça relacionada','Organiza um encontro?','O fluxo federado de envio e validação ainda não está ativo.','Conteúdo de exemplo em espanhol.']}[lang];
 document.querySelectorAll('[data-text]').forEach(n=>n.textContent=strings[+n.dataset.text]);document.querySelectorAll('[data-home]').forEach(n=>n.href='index.html?lang='+lang);document.querySelectorAll('[data-lang-link]').forEach(n=>n.href='agenda.html?lang='+n.dataset.langLink);document.querySelector('[data-lang-link="'+lang+'"]').setAttribute('aria-current','page');
 const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const selects=[...document.querySelectorAll('.agenda-filters select')];
 const options=[...new Set(AGENDA_DATA.map(r=>r[0]))],types=[...new Set(AGENDA_DATA.map(r=>r[1]))],topics=[...new Set(AGENDA_DATA.flatMap(r=>r[2]))];
 [options,types,topics].forEach((arr,i)=>{selects[i].innerHTML='<option value="">'+e(strings[8])+'</option>'+arr.map(v=>'<option>'+e(v)+'</option>').join('');});
 function draw(){const [unit,type,topic]=selects.map(s=>s.value),filtered=AGENDA_DATA.filter(r=>(!unit||r[0]===unit)&&(!type||r[1]===type)&&(!topic||r[2].includes(topic)));document.getElementById('agenda-count').textContent=filtered.length+' '+strings[9];document.getElementById('agenda-list').innerHTML=filtered.length?filtered.map(([u,t,topics,title,desc,id])=>`<article class="agenda-event" lang="es"><span class="section-kicker">${e(t)} · Propuesta sin confirmar</span><h3>${e(title)}</h3><p>${e(desc)}</p><span class="chart-caption">${e(u)} · ${e(topics.join(' / '))} · Fecha por confirmar</span>${id?`<a href="articulo.html?id=${encodeURIComponent(id)}&lang=${lang}#evidence">${e(strings[11])}</a>`:''}</article>`).join(''):'<p>'+e(strings[10])+'</p>';}
 selects.forEach(s=>s.addEventListener('change',draw));document.getElementById('agenda-theme').onclick=()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('vitrina-theme',t);}catch(e){}};draw();
})();
