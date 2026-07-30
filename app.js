// ============ DATOS DEL CURSO ============
// IMPORTANTE: reemplazar "videos/leccionX.mp4" por la ruta real una vez subidos los videos a GitHub

const COURSE = {
  id: "curso1",
  title: "Vender por WhatsApp con IA en 7 días",
  lessons: [
    {
      id: 1,
      title: "Armá tu perfil de vendedor IA",
      duration: "2:05",
      video: "videos/leccion1.mp4",
      text: [
        "¿Sabías que el setenta por ciento de la gente decide si te compra o no en los primeros diez segundos que entra a tu WhatsApp? Hoy armamos un perfil que genera confianza desde el primer vistazo.",
        "Tu perfil de WhatsApp Business tiene tres partes que casi nadie configura bien: la foto, la descripción, y el catálogo.",
        "La foto: nada de fotos borrosas o tu cara de perfil personal. Si vendés productos, usá tu logo o una foto clara del producto estrella.",
        "La descripción: en dos líneas tenés que responder tres preguntas: qué vendés, para quién, y por qué confiar en vos. Nada de frases genéricas.",
        "El catálogo: subí tus 3 a 5 productos más pedidos, con foto y precio.",
        "Tu ejercicio de hoy: pedile a la IA tu propia descripción con el prompt de la clase, y actualizá tu WhatsApp Business ahora mismo."
      ],
      keyPoints: ["Foto clara y profesional, no tu foto personal", "Descripción: qué vendés, para quién, por qué confiar", "Catálogo con 3-5 productos, foto y precio"],
      quiz: [
        { q: "¿Cuáles son las 3 partes del perfil de WhatsApp Business que hay que configurar bien?", options: ["Nombre, precio y horario", "Foto, descripción y catálogo", "Logo, dirección y teléfono", "Bio, ubicación y reseñas"], correct: 1, feedback: "La lección se enfoca en foto, descripción y catálogo como los 3 puntos clave." },
        { q: "Según la lección, ¿qué es mejor evitar en la descripción?", options: ["Mencionar qué vendés", "Frases genéricas como \"la mejor calidad al mejor precio\"", "Decir para quién es tu producto", "Explicar por qué confiar en vos"], correct: 1, feedback: "Las frases genéricas no le dicen nada concreto al cliente." },
        { q: "¿Cuántos productos como mínimo se recomienda subir al catálogo?", options: ["1", "3", "10", "No hace falta catálogo"], correct: 1, feedback: "La lección recomienda entre 3 y 5 productos con foto y precio." },
        { q: "¿Qué foto de perfil recomienda evitar la lección?", options: ["El logo del negocio", "Una foto profesional del vendedor", "La foto de perfil personal borrosa", "Una foto del producto estrella"], correct: 2, feedback: "Una foto borrosa o personal no genera la misma confianza que una clara y profesional." }
      ]
    },
    {
      id: 2,
      title: "Mensajes que no suenan a robot",
      duration: "1:47",
      video: "videos/leccion2.mp4",
      text: [
        "¿Cuántas veces entraste a un WhatsApp Business y el primer mensaje automático te dio ganas de cerrar el chat? Hoy armamos el tuyo.",
        "Los mensajes automáticos sirven para dos momentos clave: cuando alguien te escribe por primera vez, y cuando te preguntan siempre lo mismo.",
        "Un buen mensaje de bienvenida tiene tres partes: saluda con calidez, dice quién sos en una línea, y le da al cliente una razón para esperar tu respuesta.",
        "Las respuestas rápidas deben ser directas, pero mantener tu forma de hablar, no la de un manual corporativo.",
        "Tu ejercicio de hoy: generá tu mensaje de bienvenida y dos respuestas rápidas para lo que más te preguntan."
      ],
      keyPoints: ["Mensaje de bienvenida cálido, no genérico", "Decí en cuánto tiempo respondés", "Respuestas rápidas con tu propio estilo"],
      quiz: [
        { q: "¿Cuáles son los 2 momentos clave donde sirven los mensajes automáticos?", options: ["Al abrir y cerrar el negocio", "Primera vez que escriben y preguntas repetidas", "Solo cuando hay ofertas", "Solo los fines de semana"], correct: 1, feedback: "Sirven para la primera interacción y para responder preguntas frecuentes." },
        { q: "¿Qué error común señala la lección sobre los mensajes automáticos?", options: ["Ser demasiado cortos", "Sonar genéricos, como una empresa grande", "Usar emojis", "Responder muy rápido"], correct: 1, feedback: "Sonar a corporación gigante le resta cercanía a tu negocio." },
        { q: "Un buen mensaje de bienvenida NO debería incluir:", options: ["Un saludo cálido", "Quién sos o qué vendés", "Una plantilla corporativa impersonal", "En cuánto tiempo respondés"], correct: 2, feedback: "Las plantillas impersonales alejan al cliente en vez de acercarlo." },
        { q: "¿Para qué sirven las respuestas rápidas?", options: ["Para preguntas que se repiten todo el tiempo", "Solo para despedirse", "Para bloquear clientes", "Para mandar publicidad"], correct: 0, feedback: "Ahorran tiempo en las consultas más frecuentes: precio, envío, pago." }
      ]
    },
    {
      id: 3,
      title: "Respondé consultas en segundos",
      duration: "1:44",
      video: "videos/leccion3.mp4",
      text: [
        "Cuando alguien te pregunta el precio y tardás una hora en contestar, en ese tiempo ya le escribió a tres vendedores más.",
        "Hay tres objeciones que se repiten en cualquier rubro: el precio, el envío, y la confianza.",
        "Con el precio: nunca respondas solo el número, acompañalo del motivo por el que vale eso.",
        "Con el envío: sé específico, decí el rango real y ofrecé una alternativa si hay apuro.",
        "Con la desconfianza: no te pongas a la defensiva, respondé con hechos concretos.",
        "Tu ejercicio de hoy: generá tus tres respuestas y guardalas como respuestas rápidas."
      ],
      keyPoints: ["Precio: siempre con contexto, no solo el número", "Envío: rango específico, no \"depende\"", "Confianza: hechos concretos, no a la defensiva"],
      quiz: [
        { q: "¿Cuáles son las 3 objeciones más comunes según la lección?", options: ["Precio, envío y confianza", "Color, talle y stock", "Horario, ubicación y pago", "Nombre, edad y dirección"], correct: 0, feedback: "Estas tres objeciones se repiten en cualquier rubro." },
        { q: "Al responder el precio, ¿qué recomienda la lección?", options: ["Decir solo el número", "Acompañarlo con el motivo por el que vale eso", "No responder hasta que insistan", "Ofrecer siempre un descuento"], correct: 1, feedback: "El contexto invita a comparar por valor, no solo por plata." },
        { q: "Frente a la desconfianza del cliente, ¿qué es mejor evitar?", options: ["Mostrar hace cuánto vendés", "Ponerse a la defensiva", "Mostrar una reseña real", "Responder con hechos concretos"], correct: 1, feedback: "La actitud defensiva genera más desconfianza, no menos." },
        { q: "¿Qué beneficio da tener las respuestas guardadas de antemano?", options: ["Vender menos", "Responder en segundos, no en una hora", "Evitar hablar con clientes", "Subir los precios"], correct: 1, feedback: "La rapidez de respuesta es clave para no perder la venta." }
      ]
    },
    {
      id: 4,
      title: "Fotos de producto con IA",
      duration: "1:21",
      video: "videos/leccion4.mp4",
      text: [
        "Una foto borrosa o con mala luz le cuesta clientes a tu negocio antes de que puedas decir una sola palabra.",
        "Necesitás resolver tres problemas típicos: fondo desprolijo, mala luz, y foto sin foco claro.",
        "La luz natural de una ventana, de día, es mejor que cualquier lámpara de tu casa.",
        "Hay una app gratuita hecha justo para esto: PhotoRoom. Quita el fondo y genera fondos de estudio automáticamente.",
        "Tu ejercicio de hoy: mejorá la foto de tu producto estrella con PhotoRoom y subila a tu catálogo."
      ],
      keyPoints: ["Fondo simple, luz natural, un producto por foto", "PhotoRoom: gratis, quita fondo y mejora la imagen", "Varias fotos prolijas, mejor que una amontonada"],
      quiz: [
        { q: "¿Cuáles son los 3 problemas típicos de una mala foto de producto?", options: ["Fondo desprolijo, mala luz y foto sin foco claro", "Precio, marca y talle", "Formato, tamaño y peso del archivo", "Color, textura y sabor"], correct: 0, feedback: "Estos tres problemas son los que más afectan la percepción del producto." },
        { q: "Según la lección, ¿qué luz es mejor para las fotos?", options: ["Flash directo", "Luz natural de ventana, de día", "Luz de una lámpara común", "Sin luz, en la oscuridad"], correct: 1, feedback: "La luz natural evita sombras duras y colores raros." },
        { q: "¿Qué herramienta recomienda la lección para mejorar fotos gratis?", options: ["Photoshop", "PhotoRoom", "Canva Pro", "Instagram"], correct: 1, feedback: "PhotoRoom está especializada en fotos de producto para e-commerce." },
        { q: "Si tenés varios productos, ¿qué conviene más?", options: ["Una sola foto con todo amontonado", "Varias fotos prolijas, un producto por foto", "No sacar fotos", "Sacarlas todas de noche"], correct: 1, feedback: "Cada producto merece su propia foto clara y prolija." }
      ]
    },
    {
      id: 5,
      title: "Descripciones que venden",
      duration: "1:39",
      video: "videos/leccion5.mp4",
      text: [
        "Una foto buena te hace mirar, pero una buena descripción te hace comprar.",
        "La mayoría de las descripciones fallan porque cuentan características, no beneficios.",
        "Tres ingredientes: beneficio concreto, escasez real (nunca inventada), y un cierre con acción.",
        "La escasez falsa se nota y rompe la confianza para siempre.",
        "Tu ejercicio de hoy: elegí tu producto más vendido, generá su nueva descripción y actualizala."
      ],
      keyPoints: ["Beneficio, no solo características", "Escasez real, nunca inventada", "Cerrá con una acción clara"],
      quiz: [
        { q: "¿Cuál es la diferencia entre característica y beneficio, según la lección?", options: ["Son lo mismo", "El beneficio explica qué problema le resuelve al cliente", "La característica siempre vende más", "El beneficio es más largo de escribir"], correct: 1, feedback: "El beneficio conecta la característica con lo que el cliente gana." },
        { q: "¿Qué dice la lección sobre la escasez o urgencia?", options: ["Siempre hay que inventarla para vender más", "Solo debe usarse si es real, la falsa rompe la confianza", "Nunca hay que mencionarla", "Solo sirve para productos caros"], correct: 1, feedback: "La escasez falsa se nota y daña la confianza a largo plazo." },
        { q: "¿Con qué debería terminar una buena descripción?", options: ["Con un cierre que invite a la acción", "Con el precio en mayúsculas", "Con una disculpa", "Sin ninguna indicación clara"], correct: 0, feedback: "El cierre con acción empuja a decidir ahora, no después." },
        { q: "¿Qué transmite una descripción bien escrita, según la lección?", options: ["Un folleto publicitario", "Calidez y cercanía, no gritos", "Desconfianza", "Indiferencia"], correct: 1, feedback: "La calidez convence más que la exageración." }
      ]
    },
    {
      id: 6,
      title: "Seguimiento sin ser pesado",
      duration: "1:34",
      video: "videos/leccion6.mp4",
      text: [
        "Alguien te preguntó el precio hace tres días y no volvió a escribir. Esa venta todavía no está cerrada.",
        "Un buen seguimiento no insiste, recuerda con valor agregado, en una secuencia de 2-3 mensajes espaciados.",
        "El primero, a las 24-48 horas: recordatorio suave. El segundo: una pregunta abierta. El tercero: dejás la puerta abierta y parás.",
        "Tu ejercicio de hoy: generá tu secuencia de seguimiento y mandale el primer mensaje a alguien pendiente."
      ],
      keyPoints: ["Secuencia de 2-3 mensajes, espaciados en el tiempo", "Cada mensaje con un motivo distinto", "Después del tercero, parás de insistir"],
      quiz: [
        { q: "Cuando alguien pregunta y no responde más, ¿qué sugiere la lección?", options: ["Olvidarse de esa venta", "Hacer un seguimiento con una secuencia de mensajes", "Escribirle todos los días seguidos", "Bloquearlo"], correct: 1, feedback: "Una secuencia espaciada recupera ventas sin ser invasiva." },
        { q: "¿Qué NO debería ser el primer mensaje de seguimiento?", options: ["Un recordatorio suave con valor", "Solo \"¿lo pensaste?\" sin nada más", "Algo enviado a las 24-48 horas", "Relacionado al producto consultado"], correct: 1, feedback: "Un mensaje sin valor agregado suena solo a presión." },
        { q: "¿Qué caracteriza al segundo mensaje de la secuencia?", options: ["Repetir exactamente el primero", "Ser distinto, como una pregunta abierta", "Ser más agresivo", "Ofrecer un descuento grande"], correct: 1, feedback: "Variar el enfoque invita a responder sin presionar." },
        { q: "¿Qué pasa si se insiste después del tercer mensaje?", options: ["Aumenta la venta siempre", "Puede cansar o espantar al cliente", "No tiene ningún efecto", "Es lo que recomienda la lección"], correct: 1, feedback: "Insistir de más puede arruinar futuras oportunidades de venta." }
      ]
    },
    {
      id: 7,
      title: "Cerrá la venta y pedí recomendaciones",
      duration: "1:52",
      video: "videos/leccion7.mp4",
      text: [
        "Hoy aprendés lo que cierra el círculo: cómo pedir la venta sin sonar desesperado, y cómo conseguir recomendaciones sin sonar incómodo.",
        "La mayoría de las ventas se pierden porque nadie le preguntó directamente al cliente si quería comprar.",
        "Un buen cierre resume el beneficio principal y hace una pregunta directa de sí o no.",
        "Justo después de cerrar una venta es el mejor momento para pedir una recomendación: el cliente está contento y con la guardia baja.",
        "Tu ejercicio de hoy: generá tu mensaje de cierre y tu mensaje de recomendación. Con esto, terminaste el curso completo."
      ],
      keyPoints: ["Cierre: resumen + pregunta directa de sí o no", "Pedí recomendaciones justo después de la venta", "Casi nadie pide recomendaciones, por eso funciona pedirlas"],
      quiz: [
        { q: "Según la lección, ¿por qué se pierden la mayoría de las ventas?", options: ["Porque el cliente dice que no", "Porque nadie le preguntó directamente si quería comprar", "Porque el precio es muy alto siempre", "Porque no hay stock"], correct: 1, feedback: "Muchas veces falta simplemente pedir la venta con claridad." },
        { q: "Un buen cierre de venta incluye una pregunta que:", options: ["Sea larga y con muchas opciones", "Solo necesite un sí o un no", "Sea sobre otro tema", "Genere dudas"], correct: 1, feedback: "Una pregunta directa de sí o no facilita la decisión." },
        { q: "¿Cuál es el mejor momento para pedir una recomendación?", options: ["Antes de que compre", "Justo después de cerrar la venta, con el cliente contento", "Una semana después", "Nunca es un buen momento"], correct: 1, feedback: "El cliente recién comprado está más dispuesto a ayudar." },
        { q: "Según la lección, ¿por qué mucha gente no consigue recomendaciones?", options: ["Porque los clientes nunca ayudan", "Porque casi nadie las pide de forma directa", "Porque está prohibido pedirlas", "Porque no funcionan"], correct: 1, feedback: "Pedirlas claramente es lo que realmente falta hacer." }
      ]
    }
  ],
  finalQuiz: [
    { q: "¿Cuáles son las 3 partes clave de un buen perfil de WhatsApp Business?", options: ["Foto, descripción y catálogo", "Nombre, precio y horario", "Logo, dirección y reseñas", "Bio, ubicación y stock"], correct: 0, feedback: "Repaso de la Lección 1." },
    { q: "¿Qué hace que un mensaje automático no suene a robot?", options: ["Una plantilla corporativa genérica", "Calidez, claridad de quién sos y tu propio estilo", "No responder nunca", "Copiar el de otro negocio"], correct: 1, feedback: "Repaso de la Lección 2." },
    { q: "¿Cuáles son las 3 objeciones más comunes al vender?", options: ["Precio, envío y confianza", "Color, talle y stock", "Nombre, edad y dirección", "Horario, ubicación y pago"], correct: 0, feedback: "Repaso de la Lección 3." },
    { q: "¿Qué herramienta gratuita mejora fotos de producto?", options: ["Photoshop", "PhotoRoom", "Canva Pro", "Instagram"], correct: 1, feedback: "Repaso de la Lección 4." },
    { q: "¿Cuál es la diferencia entre característica y beneficio?", options: ["Son lo mismo", "El beneficio explica qué problema le resuelve al cliente", "La característica siempre vende más", "No hay diferencia real"], correct: 1, feedback: "Repaso de la Lección 5." },
    { q: "¿Cómo debería ser una buena secuencia de seguimiento?", options: ["Un solo mensaje insistente", "Espaciada, con mensajes distintos entre sí", "Todos los días sin parar", "No hace falta seguimiento"], correct: 1, feedback: "Repaso de la Lección 6." },
    { q: "¿Qué tipo de pregunta cierra mejor una venta?", options: ["Una pregunta abierta y larga", "Una pregunta directa de sí o no", "Ninguna pregunta", "Una pregunta sobre otro producto"], correct: 1, feedback: "Repaso de la Lección 7." },
    { q: "¿Cuándo es el mejor momento para pedir una recomendación?", options: ["Antes de la compra", "Justo después de cerrar la venta", "Nunca", "Un mes después"], correct: 1, feedback: "Repaso de la Lección 7." }
  ]
};

// ============ ESTADO Y PERSISTENCIA ============

const STORAGE_KEY = "vendia_progress_v1";

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return {
    xp: 0,
    completedLessons: [],       // ids de lecciones con video/lectura vista
    quizScores: {},             // { lessonId: {correct, total} }
    finalQuizDone: false,
    finalQuizScore: null,
    diplomaUnlocked: false,
    streak: 0,
    bestStreak: 0,
    lastActiveDate: null,       // "YYYY-MM-DD"
    activeDates: [],            // historial simple de fechas activas
    formatPref: "video",        // "video" | "text"
    userName: "Vos"
  };
}

let state = loadState();

function saveState(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function todayStr(){
  const d = new Date();
  return d.toISOString().slice(0,10);
}

function registerActivity(){
  const today = todayStr();
  if(state.lastActiveDate === today) return; // ya contada hoy

  const y = new Date(); y.setDate(y.getDate()-1);
  const yesterday = y.toISOString().slice(0,10);

  if(state.lastActiveDate === yesterday){
    state.streak += 1;
  } else {
    state.streak = 1; // se cortó la racha o es el primer día
  }
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.lastActiveDate = today;
  if(!state.activeDates.includes(today)) state.activeDates.push(today);
  saveState();
}

function addXP(amount){
  state.xp += amount;
  saveState();
}

function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=> t.classList.remove('show'), 2200);
}

// ============ NAVEGACIÓN ============

let currentView = "inicio";
let currentLessonId = null;
let quizContext = null; // { lessonId | 'final', qIndex, answers: [] }

function navigate(view, params={}){
  currentView = view;
  if(params.lessonId !== undefined) currentLessonId = params.lessonId;
  render();
  document.getElementById('screen').scrollTop = 0;
}

function firstUnlockedLesson(){
  for(const l of COURSE.lessons){
    if(!state.completedLessons.includes(l.id)) return l.id;
  }
  return COURSE.lessons[COURSE.lessons.length-1].id;
}

function isLessonUnlocked(lessonId){
  const idx = COURSE.lessons.findIndex(l=>l.id===lessonId);
  if(idx===0) return true;
  const prev = COURSE.lessons[idx-1];
  return state.completedLessons.includes(prev.id);
}

// ============ RENDER ============

function render(){
  const screen = document.getElementById('screen');
  const nav = document.getElementById('navbar');

  if(currentView === 'lesson' || currentView === 'quiz' || currentView === 'quizResult' || currentView === 'finalQuiz' || currentView === 'finalQuizResult'){
    nav.style.display = 'none';
  } else {
    nav.style.display = 'flex';
    document.querySelectorAll('.navitem').forEach(el=>{
      el.classList.toggle('active', el.dataset.view === currentView);
    });
  }

  if(currentView === 'inicio') screen.innerHTML = renderInicio();
  else if(currentView === 'cursos') screen.innerHTML = renderCursos();
  else if(currentView === 'lesson') screen.innerHTML = renderLesson(currentLessonId);
  else if(currentView === 'quiz') screen.innerHTML = renderQuiz();
  else if(currentView === 'quizResult') screen.innerHTML = renderQuizResult();
  else if(currentView === 'finalQuiz') screen.innerHTML = renderFinalQuiz();
  else if(currentView === 'finalQuizResult') screen.innerHTML = renderFinalQuizResult();
  else if(currentView === 'progreso') screen.innerHTML = renderProgreso();
  else if(currentView === 'perfil') screen.innerHTML = renderPerfil();

  attachHandlers();
}

function renderInicio(){
  const nextId = firstUnlockedLesson();
  const lesson = COURSE.lessons.find(l=>l.id===nextId);
  const done = state.completedLessons.length;

  return `
    <div class="topbar">
      <div class="brand">Vend<span>IA</span></div>
      <div class="stats">
        <div class="pill streak">🔥 ${state.streak}</div>
        <div class="pill xp">⚡ ${state.xp}</div>
      </div>
    </div>
    <div class="page-title">Hola, ${escapeHtml(state.userName)} 👋</div>
    <div class="page-sub">Día ${Math.min(done+1,7)} de tu curso — seguí la racha</div>

    <div class="lesson-bubble" data-action="open-lesson" data-id="${lesson.id}">
      <div class="lesson-eyebrow">Lección de hoy</div>
      <div class="lesson-title-big">${escapeHtml(lesson.title)}</div>
      <div class="lesson-meta-row">
        <span class="lesson-time">⏱ ${lesson.duration}</span>
        <span class="cta-btn">Continuar →</span>
      </div>
    </div>

    <div class="section-label">${escapeHtml(COURSE.title)}</div>
    <div class="lesson-list">
      ${COURSE.lessons.map(l=>lessonRowHtml(l)).join('')}
    </div>
  `;
}

function renderCursos(){
  const done = state.completedLessons.length;
  const pct = Math.round((done/COURSE.lessons.length)*100);
  return `
    <div class="topbar">
      <div class="brand">Vend<span>IA</span></div>
      <div class="pill streak">🔥 ${state.streak}</div>
    </div>
    <div class="page-title">Tus cursos</div>
    <div class="page-sub">Micro-cursos de IA para vender más</div>

    <div class="course-card">
      <div class="course-tag">${done===7 ? 'Completado' : 'En curso'}</div>
      <div class="course-title">${escapeHtml(COURSE.title)}</div>
      <div class="course-progress-track"><div class="course-progress-fill" style="width:${pct}%"></div></div>
      <div class="course-progress-label">${done} de ${COURSE.lessons.length} lecciones</div>
    </div>

    <div class="section-label">
      Lecciones
      <span class="diploma-badge">🎓 ${state.diplomaUnlocked ? 'Diploma obtenido' : 'Diploma al 7/7'}</span>
    </div>
    <div class="lesson-list">
      ${COURSE.lessons.map(l=>lessonRowHtml(l)).join('')}
    </div>

    ${done===7 ? `
      <div class="section-label">Evaluación final</div>
      <div class="lesson-row ${state.finalQuizDone ? 'done' : 'current'}" data-action="open-final-quiz">
        <div class="lesson-num">🎓</div>
        <div class="lesson-text">
          <div class="lesson-title">Cuestionario final + Diploma</div>
          <div class="lesson-meta">${state.finalQuizDone ? `Completado · ${state.finalQuizScore.correct}/${state.finalQuizScore.total}` : '8 preguntas de repaso'}</div>
        </div>
        ${state.finalQuizDone ? '<span class="check">✓</span>' : ''}
      </div>
    ` : ''}

    <div class="section-label" style="margin-top:24px;">Próximamente</div>
    <div class="lesson-row locked">
      <div class="lesson-num">🔒</div>
      <div class="lesson-text">
        <div class="lesson-title">Curso 2 · en preparación</div>
        <div class="lesson-meta">Nuevo micro-curso, muy pronto</div>
      </div>
    </div>
  `;
}

function lessonRowHtml(l){
  const isDone = state.completedLessons.includes(l.id);
  const unlocked = isLessonUnlocked(l.id);
  const quizInfo = state.quizScores[l.id];
  let cls = 'lesson-row';
  if(isDone) cls += ' done';
  else if(unlocked) cls += ' current';
  else cls += ' locked';

  let meta = l.duration;
  if(isDone && quizInfo) meta += ` · cuestionario ${quizInfo.correct}/${quizInfo.total}`;
  else if(!unlocked) meta += ' · se desbloquea al terminar la anterior';

  return `
    <div class="${cls}" ${unlocked ? `data-action="open-lesson" data-id="${l.id}"` : ''}>
      <div class="lesson-num">${isDone ? '✓' : l.id}</div>
      <div class="lesson-text">
        <div class="lesson-title">${escapeHtml(l.title)}</div>
        <div class="lesson-meta">${meta}</div>
      </div>
      ${!unlocked ? '<span style="font-size:14px;">🔒</span>' : ''}
    </div>
  `;
}

function renderLesson(lessonId){
  const lesson = COURSE.lessons.find(l=>l.id===lessonId);
  const fmt = state.formatPref === 'text' ? 'text' : 'video';

  return `
    <div class="back-row" data-action="back-to-cursos">
      <div class="back-btn">←</div>
      <div class="page-title" style="font-size:16px; margin:0;">${escapeHtml(lesson.title)}</div>
    </div>

    <div class="format-toggle">
      <div class="format-btn ${fmt==='video'?'selected':''}" data-action="set-format" data-fmt="video">▶ Ver clase</div>
      <div class="format-btn ${fmt==='text'?'selected':''}" data-action="set-format" data-fmt="text">Aa Leer clase</div>
    </div>

    ${fmt==='video' ? `
      <div class="video-wrap">
        <video controls playsinline poster="" src="${lesson.video}"></video>
      </div>
    ` : `
      <div class="read-box">
        ${lesson.text.map(p=>`<p>${escapeHtml(p)}</p>`).join('')}
      </div>
    `}

    <div class="keypoints">
      <div class="keypoints-title">✨ Puntos clave</div>
      <ul>${lesson.keyPoints.map(k=>`<li>${escapeHtml(k)}</li>`).join('')}</ul>
    </div>

    <button class="btn btn-primary" data-action="finish-lesson" data-id="${lesson.id}">
      ${state.completedLessons.includes(lesson.id) ? 'Repasar cuestionario' : 'Ya la vi, hacer cuestionario →'}
    </button>
  `;
}

function renderQuiz(){
  const lesson = COURSE.lessons.find(l=>l.id===quizContext.lessonId);
  const q = lesson.quiz[quizContext.qIndex];
  const total = lesson.quiz.length;
  const answered = quizContext.answers[quizContext.qIndex] !== undefined;
  const selected = quizContext.answers[quizContext.qIndex];

  return `
    <div class="back-row" data-action="back-to-cursos">
      <div class="back-btn">✕</div>
    </div>
    <div class="progress-track">
      ${lesson.quiz.map((_,i)=>`<div class="progress-seg ${i<=quizContext.qIndex ? 'filled':''}"></div>`).join('')}
    </div>
    <div class="quiz-eyebrow">Pregunta ${quizContext.qIndex+1} de ${total} · ${escapeHtml(lesson.title)}</div>
    <div class="quiz-question">${escapeHtml(q.q)}</div>
    <div class="options">
      ${q.options.map((opt,i)=>{
        let cls = 'option';
        let icon = '';
        if(answered){
          if(i===q.correct){ cls+=' correct'; icon='✓'; }
          else if(i===selected){ cls+=' incorrect'; icon='✕'; }
        }
        return `<button class="${cls}" ${answered?'disabled':''} data-action="answer-quiz" data-idx="${i}">
          <span class="option-letter">${String.fromCharCode(65+i)}</span> ${escapeHtml(opt)}
          ${icon?`<span class="option-icon">${icon}</span>`:''}
        </button>`;
      }).join('')}
    </div>
    ${answered && selected!==q.correct ? `<div class="feedback-box"><b>Casi.</b> ${escapeHtml(q.feedback)}</div>` : ''}
    <button class="btn btn-primary" data-action="next-quiz-question" ${answered?'':'disabled'}>
      ${quizContext.qIndex+1 === total ? 'Ver resultado' : 'Continuar →'}
    </button>
  `;
}

function renderQuizResult(){
  const lesson = COURSE.lessons.find(l=>l.id===quizContext.lessonId);
  const correct = quizContext.answers.filter((a,i)=>a===lesson.quiz[i].correct).length;
  const total = lesson.quiz.length;

  return `
    <div class="quiz-result">
      <div class="quiz-result-emoji">🎯</div>
      <div class="quiz-result-title">¡Cuestionario completo!</div>
      <div class="quiz-result-sub">Respondiste ${correct} de ${total} correctamente.<br>No hay nota que aprobar: lo importante es que ya repasaste lo esencial.</div>
      <div class="score-box"><span>Correctas</span><span style="color:var(--green); font-weight:700;">${correct} / ${total}</span></div>
      <button class="btn btn-primary" data-action="retry-quiz">Rehacer cuestionario</button>
      <button class="btn btn-secondary" data-action="show-answers" style="margin-top:10px;">Ver respuestas correctas</button>
      <button class="btn btn-secondary" data-action="continue-after-quiz" style="margin-top:10px; background:var(--navy); color:white; border:none;">Continuar →</button>
    </div>
  `;
}

function renderFinalQuiz(){
  const q = COURSE.finalQuiz[quizContext.qIndex];
  const total = COURSE.finalQuiz.length;
  const answered = quizContext.answers[quizContext.qIndex] !== undefined;
  const selected = quizContext.answers[quizContext.qIndex];

  return `
    <div class="back-row" data-action="back-to-cursos">
      <div class="back-btn">✕</div>
    </div>
    <div class="progress-track">
      ${COURSE.finalQuiz.map((_,i)=>`<div class="progress-seg ${i<=quizContext.qIndex ? 'filled':''}"></div>`).join('')}
    </div>
    <div class="quiz-eyebrow">Pregunta ${quizContext.qIndex+1} de ${total} · Evaluación final</div>
    <div class="quiz-question">${escapeHtml(q.q)}</div>
    <div class="options">
      ${q.options.map((opt,i)=>{
        let cls = 'option';
        let icon = '';
        if(answered){
          if(i===q.correct){ cls+=' correct'; icon='✓'; }
          else if(i===selected){ cls+=' incorrect'; icon='✕'; }
        }
        return `<button class="${cls}" ${answered?'disabled':''} data-action="answer-final-quiz" data-idx="${i}">
          <span class="option-letter">${String.fromCharCode(65+i)}</span> ${escapeHtml(opt)}
          ${icon?`<span class="option-icon">${icon}</span>`:''}
        </button>`;
      }).join('')}
    </div>
    ${answered && selected!==q.correct ? `<div class="feedback-box"><b>Casi.</b> ${escapeHtml(q.feedback)}</div>` : ''}
    <button class="btn btn-primary" data-action="next-final-question" ${answered?'':'disabled'}>
      ${quizContext.qIndex+1 === total ? 'Ver resultado' : 'Continuar →'}
    </button>
  `;
}

function renderFinalQuizResult(){
  const correct = quizContext.answers.filter((a,i)=>a===COURSE.finalQuiz[i].correct).length;
  const total = COURSE.finalQuiz.length;
  return `
    <div class="quiz-result">
      <div class="quiz-result-emoji">🎓</div>
      <div class="quiz-result-title">¡Terminaste el curso!</div>
      <div class="quiz-result-sub">Respondiste ${correct} de ${total} correctamente.<br>Tu diploma ya está desbloqueado. ¡Felicitaciones!</div>
      <div class="score-box"><span>Correctas</span><span style="color:var(--green); font-weight:700;">${correct} / ${total}</span></div>
      <button class="btn btn-primary" data-action="unlock-diploma">Ver mi diploma 🎉</button>
    </div>
  `;
}

function renderProgreso(){
  const weekDays = ['L','M','M','J','V','S','D'];
  const todayIdx = (new Date().getDay()+6)%7; // lunes=0
  return `
    <div class="topbar"><div class="brand">Vend<span>IA</span></div></div>
    <div class="page-title">Tu progreso</div>

    <div class="streak-hero">
      <div class="streak-flame">🔥</div>
      <div class="streak-number">${state.streak}</div>
      <div class="streak-label">días de racha seguidos</div>
    </div>

    <div class="week-row">
      ${weekDays.map((d,i)=>`
        <div class="day-chip">
          <div class="day-dot ${i<=todayIdx && state.streak>0 && i>=todayIdx-Math.min(state.streak,todayIdx+1)+1 ? 'active':''}">${i===todayIdx?'🔥':'·'}</div>
          <div class="day-label">${d}</div>
        </div>`).join('')}
    </div>

    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon">⚡</div><div class="stat-value">${state.xp}</div><div class="stat-label">XP total</div></div>
      <div class="stat-card"><div class="stat-icon">✅</div><div class="stat-value">${state.completedLessons.length}/7</div><div class="stat-label">Lecciones hechas</div></div>
      <div class="stat-card"><div class="stat-icon">📝</div><div class="stat-value">${avgQuizScore()}%</div><div class="stat-label">Promedio cuestionarios</div></div>
      <div class="stat-card"><div class="stat-icon">🏆</div><div class="stat-value">${state.diplomaUnlocked?1:0}</div><div class="stat-label">Diplomas ganados</div></div>
    </div>

    <div class="section-label">Diplomas</div>
    ${state.diplomaUnlocked ? `
      <div class="diploma-card">
        <div class="diploma-ribbon">🎓</div>
        <div class="diploma-title">${escapeHtml(COURSE.title)}</div>
        <div class="diploma-sub">Completado el ${state.diplomaDate || todayStr()}</div>
        <div class="diploma-btn" data-action="download-diploma">Descargar diploma</div>
      </div>
    ` : `
      <div class="diploma-locked">
        <div class="locked-icon">🔒</div>
        <div>
          <div class="locked-title">${escapeHtml(COURSE.title)}</div>
          <div class="locked-sub">Completá las ${7-state.completedLessons.length} lecciones que faltan para desbloquearlo</div>
        </div>
      </div>
    `}

    <div class="section-label">Tu racha</div>
    <div style="background:var(--card); border:1px solid var(--line); border-radius:16px; padding:14px; font-size:12.5px; color:var(--navy-soft); line-height:1.5;">
      Llevás <b style="color:var(--navy);">${state.streak} día${state.streak===1?'':'s'} seguidos</b> sin cortar la racha. Tu mejor racha histórica es de <b style="color:var(--navy);">${state.bestStreak} día${state.bestStreak===1?'':'s'}</b>.
    </div>
  `;
}

function avgQuizScore(){
  const scores = Object.values(state.quizScores);
  if(scores.length===0) return 0;
  const totalCorrect = scores.reduce((s,x)=>s+x.correct,0);
  const totalQ = scores.reduce((s,x)=>s+x.total,0);
  return totalQ ? Math.round((totalCorrect/totalQ)*100) : 0;
}

function renderPerfil(){
  const initial = (state.userName||'V').charAt(0).toUpperCase();
  return `
    <div class="topbar"><div class="brand">Vend<span>IA</span></div></div>
    <div class="profile-header">
      <div class="avatar">${initial}</div>
      <div>
        <div class="profile-name">${escapeHtml(state.userName)}</div>
        <div class="profile-sub">Miembro de VendIA</div>
      </div>
    </div>
    <div class="mini-stats">
      <div class="mini-stat"><div class="mini-value">${state.streak}</div><div class="mini-label">🔥 racha</div></div>
      <div class="mini-stat"><div class="mini-value">${state.xp}</div><div class="mini-label">⚡ XP</div></div>
      <div class="mini-stat"><div class="mini-value">${state.diplomaUnlocked?1:0}</div><div class="mini-label">🏆 diplomas</div></div>
    </div>

    <div class="menu-label">Cuenta</div>
    <div class="menu-group">
      <div class="menu-item"><span class="menu-icon">👤</span> Nombre <span class="lang-badge" data-action="edit-name">${escapeHtml(state.userName)}</span></div>
      <div class="menu-item"><span class="menu-icon">🌐</span> Idioma <span class="lang-badge">Español</span></div>
    </div>

    <div class="menu-label">Preferencias</div>
    <div class="menu-group">
      <div class="menu-item"><span class="menu-icon">▶</span> Formato preferido
        <span class="lang-badge" data-action="toggle-format-pref" style="cursor:pointer;">${state.formatPref==='video'?'Video':'Texto'}</span>
      </div>
    </div>

    <div class="menu-label">Datos</div>
    <div class="menu-group">
      <div class="menu-item danger" data-action="reset-progress">🗑 Reiniciar progreso</div>
    </div>
  `;
}

function escapeHtml(str){
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ============ INTERACCIONES ============

function attachHandlers(){
  document.querySelectorAll('[data-action]').forEach(el=>{
    el.onclick = (e)=>{
      const action = el.dataset.action;
      handleAction(action, el, e);
    };
  });
}

function handleAction(action, el){
  switch(action){
    case 'open-lesson':
      navigate('lesson', {lessonId: parseInt(el.dataset.id)});
      break;
    case 'back-to-cursos':
      navigate('cursos');
      break;
    case 'set-format':
      state.formatPref = el.dataset.fmt;
      saveState();
      render();
      break;
    case 'finish-lesson':
      startQuiz(parseInt(el.dataset.id));
      break;
    case 'answer-quiz':
      quizContext.answers[quizContext.qIndex] = parseInt(el.dataset.idx);
      render();
      break;
    case 'next-quiz-question': {
      const lesson = COURSE.lessons.find(l=>l.id===quizContext.lessonId);
      if(quizContext.qIndex+1 < lesson.quiz.length){
        quizContext.qIndex++;
        render();
      } else {
        finishLessonQuiz();
      }
      break;
    }
    case 'retry-quiz':
      quizContext.qIndex = 0;
      quizContext.answers = [];
      currentView = 'quiz';
      render();
      break;
    case 'show-answers':
      toast('Revisá las opciones marcadas en verde en cada pregunta');
      break;
    case 'continue-after-quiz':
      navigate('cursos');
      break;
    case 'open-final-quiz':
      quizContext = { lessonId: 'final', qIndex: 0, answers: [] };
      navigate('finalQuiz');
      break;
    case 'answer-final-quiz':
      quizContext.answers[quizContext.qIndex] = parseInt(el.dataset.idx);
      render();
      break;
    case 'next-final-question':
      if(quizContext.qIndex+1 < COURSE.finalQuiz.length){
        quizContext.qIndex++;
        render();
      } else {
        const correct = quizContext.answers.filter((a,i)=>a===COURSE.finalQuiz[i].correct).length;
        state.finalQuizDone = true;
        state.finalQuizScore = {correct, total: COURSE.finalQuiz.length};
        addXP(50);
        saveState();
        navigate('finalQuizResult');
      }
      break;
    case 'unlock-diploma':
      state.diplomaUnlocked = true;
      state.diplomaDate = todayStr();
      saveState();
      navigate('progreso');
      toast('¡Diploma desbloqueado! 🎉');
      break;
    case 'download-diploma':
      generateDiplomaImage();
      break;
    case 'toggle-format-pref':
      state.formatPref = state.formatPref === 'video' ? 'text' : 'video';
      saveState();
      render();
      break;
    case 'edit-name': {
      const name = prompt('¿Cómo te llamás?', state.userName);
      if(name && name.trim()){ state.userName = name.trim(); saveState(); render(); }
      break;
    }
    case 'reset-progress':
      if(confirm('¿Seguro que querés borrar todo tu progreso? Esta acción no se puede deshacer.')){
        localStorage.removeItem(STORAGE_KEY);
        state = loadState();
        navigate('inicio');
      }
      break;
  }
}

function startQuiz(lessonId){
  quizContext = { lessonId, qIndex: 0, answers: [] };
  navigate('quiz');
}

function finishLessonQuiz(){
  const lesson = COURSE.lessons.find(l=>l.id===quizContext.lessonId);
  const correct = quizContext.answers.filter((a,i)=>a===lesson.quiz[i].correct).length;
  const total = lesson.quiz.length;

  const wasAlreadyDone = state.completedLessons.includes(lesson.id);
  if(!wasAlreadyDone){
    state.completedLessons.push(lesson.id);
    addXP(20);
    registerActivity();
  }
  state.quizScores[lesson.id] = { correct, total };
  saveState();
  navigate('quizResult');
}

function generateDiplomaImage(){
  const canvas = document.createElement('canvas');
  canvas.width = 1000; canvas.height = 700;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#FAF9F6'; ctx.fillRect(0,0,1000,700);
  ctx.strokeStyle = '#FF6B35'; ctx.lineWidth = 10;
  ctx.strokeRect(30,30,940,640);
  ctx.fillStyle = '#12172B';
  ctx.textAlign = 'center';
  ctx.font = '700 22px Sora, sans-serif';
  ctx.fillText('VendIA', 500, 130);
  ctx.font = '800 42px Sora, sans-serif';
  ctx.fillText('Diploma de finalización', 500, 240);
  ctx.font = '400 20px Manrope, sans-serif';
  ctx.fillText('Se otorga el presente diploma a', 500, 320);
  ctx.font = '700 34px Sora, sans-serif';
  ctx.fillStyle = '#FF6B35';
  ctx.fillText(state.userName, 500, 390);
  ctx.fillStyle = '#12172B';
  ctx.font = '400 20px Manrope, sans-serif';
  ctx.fillText('por completar el curso', 500, 450);
  ctx.font = '700 24px Sora, sans-serif';
  ctx.fillText(COURSE.title, 500, 490);
  ctx.font = '400 16px "JetBrains Mono", monospace';
  ctx.fillStyle = '#5B6178';
  ctx.fillText(state.diplomaDate || todayStr(), 500, 560);

  const link = document.createElement('a');
  link.download = 'diploma-vendia.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// ============ INIT ============

document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('#navbar .navitem').forEach(btn=>{
    btn.onclick = ()=> navigate(btn.dataset.view);
  });
  render();

  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
});
