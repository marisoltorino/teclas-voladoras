/* ─────────────────────────────────────────────
   Teclas Voladoras – Playa Principiante + Laguna Avanzada + Cueva Campeón
   ───────────────────────────────────────────── */

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import { getFirestore, doc, getDoc, setDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAN7gNjaJ65x2e5CavYNTfE19lDFw0CAgM",
  authDomain: "kids-for-future-4272e.firebaseapp.com",
  projectId: "kids-for-future-4272e",
  storageBucket: "kids-for-future-4272e.firebasestorage.app",
  messagingSenderId: "20635420262",
  appId: "1:20635420262:web:5f192ab88bdc1276930fa7"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

const $ = id => document.getElementById(id);

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(`screen-${name}`).classList.add('active');
}

// ══════════════════════════════════════════════
// DATOS DE LECCIONES
// ══════════════════════════════════════════════

const LESSONS = [
  // ── Playa Principiante ──
  {
    id: 1, world: 'beach',
    title: "🏠 Lección 1 – Fila Central",
    instruction: `<b>¡Bienvenido a las Sierras Cordobesas!</b><br>
      Coloca tus dedos en la <b>fila central</b>: A S D F (izquierda) y J K L ; (derecha).<br>
      Los pulgares descansan en la <b>barra espaciadora</b>. ¡Siente el relieve en <b>F</b> y <b>J</b> — esos son tus anclas!`,
    sequences: [
      { prompt: "Escribe estas teclas de la fila central:", items: ["a","s","d","f","j","k","l",";"] },
      { prompt: "Ahora prueba pares:", items: ["as","sd","df","jk","kl","l;"] },
      { prompt: "Izquierda y derecha:", items: ["af","sk","dl","fj"] },
      { prompt: "Palabras cortas de la fila central:", items: ["sal","saldo","losa","ala","silla","kilo","dial","fila"] },
    ]
  },
  {
    id: 2, world: 'beach',
    title: "🔤 Lección 2 – Todas las Letras",
    instruction: `¡Ahora alcancemos las demás letras!<br>
      La <b>mano izquierda</b> cubre Q W E R T y Z X C V B.<br>
      La <b>mano derecha</b> cubre Y U I O P y N M , .<br>
      Siempre <b>regresa a la fila central</b> después de cada tecla.`,
    sequences: [
      { prompt: "Fila superior izquierda:", items: ["q","w","e","r","t","qw","we","er","rt"] },
      { prompt: "Fila superior derecha:", items: ["y","u","i","o","p","yu","ui","io","op"] },
      { prompt: "Fila inferior:", items: ["z","x","c","v","b","n","m","zx","cv","nm"] },
      { prompt: "Mezcla:", items: ["pan","uno","vez","ser","con","dar","por","mas","sur","fin"] },
    ]
  },
  {
    id: 3, world: 'beach',
    title: "💬 Lección 3 – Palabras Simples",
    instruction: `¡Buen progreso! Ahora escribamos palabras reales.<br>
      Enfócate primero en la <b>precisión</b> — la velocidad llegará sola.<br>
      Usa el dedo correcto para cada tecla y siempre vuelve a la fila central.`,
    sequences: [
      { prompt: "Palabras cortas:", items: ["sol","rio","luz","paz","vid","pan","sal","ala"] },
      { prompt: "Palabras más largas:", items: ["sierra","cumbre","condor","ladera","quebrada","torrente","cascada"] },
      { prompt: "Frases simples:", items: ["el cerro","un gran rio","monte alto","dia claro"] },
      { prompt: "Palabras de las sierras:", items: ["rio","cerro","pino","roca","niebla","prado","arroyo"] },
    ]
  },
  {
    id: 4, world: 'beach',
    title: "❗ Lección 4 – Puntuación",
    instruction: `¡Casi terminas las Sierras Cordobesas!<br>
      Ahora añade <b>puntuación</b>: punto <b>.</b> coma <b>,</b> y exclamación <b>!</b><br>
      Usa tu <b>meñique derecho</b> para el punto y <b>Shift+1</b> para la exclamación.`,
    sequences: [
      { prompt: "Práctica con punto:", items: ["fin.","para.","ya.","bien."] },
      { prompt: "Práctica con coma:", items: ["sol,mar","pez,ola","luz,red"] },
      { prompt: "Oraciones completas:", items: ["el perro corre.","un cerro alto!","el sol es rojo.","sube rapido!"] },
      { prompt: "Oraciones de las sierras:", items: ["el cerro es alto.","busca el condor!","pinos y rios.","sube ya!"] },
    ]
  },

  // ── Laguna Avanzada ──
  {
    id: 5, world: 'lagoon',
    title: "🔠 Lección 5 – Mayúsculas",
    instruction: `¡Bienvenido a la <b>Magia de Disney!</b><br>
      Es hora de usar la tecla <b>Shift</b> para letras mayúsculas.<br>
      Usa el <b>Shift izquierdo</b> para letras de la mano derecha y el <b>Shift derecho</b> para letras de la mano izquierda.<br>
      Mantén Shift presionado mientras pulsas la letra, luego suelta ambos.`,
    sequences: [
      { prompt: "Letras mayúsculas sueltas:", items: ["A","S","D","F","J","K","L"] },
      { prompt: "Mayúscula en la primera letra:", items: ["Sol","Rio","Cerro","Pino","Condor"] },
      { prompt: "Nombres propios:", items: ["Ana","Luis","Sara","Tomas","Lucia"] },
      { prompt: "Inicio de oraciones:", items: ["El sol brilla.","Un cerro alto.","Mi gato corre.","Ella salta."] },
    ]
  },
  {
    id: 6, world: 'lagoon',
    title: "📝 Lección 6 – Palabras Completas",
    instruction: `¡Ahora ampliemos tu vocabulario!<br>
      Enfócate en escribir <b>palabras completas</b> sin mirar tus manos.<br>
      Mantén los dedos en la fila central entre palabras.`,
    sequences: [
      { prompt: "Personajes Disney:", items: ["Mickey","Minnie","Donald","Simba","Elsa","Moana"] },
      { prompt: "Verbos de acción:", items: ["saltando","corriendo","volando","cantando","bailando","brillando"] },
      { prompt: "Adjetivos:", items: ["magico","colorido","brillante","increible","maravilloso","encantado"] },
      { prompt: "Palabras de Disney:", items: ["castillo","princesa","dragon","hechizo","varita","magia"] },
    ]
  },
  {
    id: 7, world: 'lagoon',
    title: "💭 Lección 7 – Oraciones",
    instruction: `¡Excelente! Ahora escribe <b>oraciones</b> completas.<br>
      Recuerda: mayúscula al inicio, puntuación al final.<br>
      Tómate tu tiempo — la precisión importa más que la velocidad.`,
    sequences: [
      { prompt: "Oraciones cortas:", items: ["Mickey baila feliz.", "Elsa canta fuerte.", "El castillo es grande.", "Vuela conmigo."] },
      { prompt: "Oraciones más largas:", items: ["El leon salta fuera de la roca.", "Ella encontro una varita magica en el castillo."] },
      { prompt: "Preguntas:", items: ["Puedes volar?", "Donde esta el castillo?", "Ves la estrella?"] },
      { prompt: "Oraciones de Disney:", items: ["El castillo brilla de noche.", "Las estrellas suben al cielo.", "Mira los fuegos artificiales!"] },
    ]
  },
  {
    id: 8, world: 'lagoon',
    title: "⚡ Lección 8 – Desafío de Velocidad",
    instruction: `Desafío final — <b>¡Carrera de velocidad!</b><br>
      Ya conoces todas las teclas. ¡Ahora aumenta tu <b>velocidad</b>!<br>
      Cada elemento tiene una cuenta regresiva — ¡escríbelo antes de que se acabe el tiempo!<br>
      ¡Mantén la calma, las manos en la fila central, y adelante!`,
    sequences: [
      { prompt: "Palabras rápidas — ¡ve rápido!", items: ["sol","luz","paz","rio","pan","sal","ala","fin","sur","mas"] },
      { prompt: "Palabras de velocidad:", items: ["magia","varita","castillo","princesa","dragon","vuelo","baile","cancion","hechizo","estrella"] },
      { prompt: "Frases de velocidad:", items: ["la gran magia","un vuelo rapido","baila ya","ve al castillo"] },
      { prompt: "Oraciones de velocidad:", items: ["Ella corre rapido!","Mickey salta.","Vuela en Disney!","Encuentra la estrella."] },
    ]
  },

  // ── Cueva Campeón ──
  {
    id: 9, world: 'cove',
    title: "📄 Lección 9 – Párrafos",
    instruction: `¡Bienvenido a <b>La Luna!</b><br>
      Ahora escribimos varias oraciones seguidas — un <b>párrafo</b> completo.<br>
      Mantén los ojos en la pantalla, no en tus manos. ¡Respira y adelante!`,
    sequences: [
      { prompt: "Pares de oraciones:", items: [
        "La luna esta lejos. El cielo es oscuro.",
        "Un astronauta camina despacio. Se mueve en la luna.",
        "Las estrellas brillan fuerte. La nave vuela alto.",
      ]},
      { prompt: "Grupos de tres oraciones:", items: [
        "La luna esta quieta. Las rocas son grises. Se siente frio.",
        "Ella encontro una gema. Era de color azul brillante. La guardo bien.",
      ]},
      { prompt: "Párrafos cortos:", items: [
        "En la luna, los astronautas caminan despacio. El suelo es gris y polvoriento. Las estrellas brillan todo el tiempo.",
        "El astronauta escribio rapido y bien. Cada palabra fue correcta. Llego a la luna con una gran sonrisa.",
      ]},
    ]
  },
  {
    id: 10, world: 'cove',
    title: "🔢 Lección 10 – Números",
    instruction: `¡Es hora de los <b>números!</b><br>
      Usa la <b>fila de números</b> en la parte superior del teclado.<br>
      Mantén el índice derecho en <b>J</b> y estira hacia arriba — siempre vuelve a la fila central.`,
    sequences: [
      { prompt: "Dígitos individuales:", items: ["1","2","3","4","5","6","7","8","9","0"] },
      { prompt: "Dos dígitos:", items: ["12","34","56","78","90","11","22","55"] },
      { prompt: "Números en contexto:", items: ["3 estrellas","10 rocas","5 crateres","7 naves","100 gemas"] },
      { prompt: "Palabras y números mezclados:", items: ["Tengo 8 anos.","Hay 12 estrellas.","Ella tiene 5 gemas.","Encontramos 3 crateres."] },
    ]
  },
  {
    id: 11, world: 'cove',
    title: "🔣 Lección 11 – Símbolos",
    instruction: `¡Casi llegas a la luna! Ahora aprende los <b>símbolos</b>.<br>
      La mayoría necesita <b>Shift + tecla numérica</b>: ! @ # $ % &amp; * ( )<br>
      Ve despacio — son teclas nuevas. La precisión supera a la velocidad aquí.`,
    sequences: [
      { prompt: "Símbolos comunes:", items: ["!","?","@","#","$","%","&","*","(",")","-","_"] },
      { prompt: "Pares de símbolos:", items: ["!?","()","@#","$%","&*"] },
      { prompt: "Símbolos en palabras:", items: ["bravo!","de verdad?","hola!","por que?","genial!"] },
      { prompt: "Símbolos en oraciones:", items: ["Saco 100%!","Es eso cierto?","Gano $5.","Que? No puede ser!"] },
    ]
  },
  {
    id: 12, world: 'cove',
    title: "🏆 Lección 12 – Gran Final",
    instruction: `<b>🏆 ¡Gran Final!</b><br>
      ¡Esto es todo — la prueba definitiva! Letras, números, símbolos y oraciones completas.<br>
      Cada elemento tiene <b>tiempo límite</b>. ¡Demuéstrale a la luna de qué estás hecho!`,
    sequences: [
      { prompt: "Mezcla rápida — ¡adelante!", items: ["rapido","Salta!","luna 3","nave #2","100%","ella vuela","Va!"] },
      { prompt: "Números y palabras:", items: ["3 naves rapidas!","10 estrellas grandes.","Tiene 5 gemas!","Nivel 12 — listo!"] },
      { prompt: "Oraciones mezcladas:", items: [
        "Escribio 100 palabras!",
        "La luna tiene 3 gemas y 5 crateres.",
        "Ve rapido — no pares!",
        "Eres un astronauta!",
      ]},
      { prompt: "Ronda final del astronauta:", items: [
        "Escribe rapido y piensa bien.",
        "100% de precision gana!",
        "Llegaste a la luna!",
        "La Luna es tuya, astronauta!",
      ]},
    ]
  },
];

// ══════════════════════════════════════════════
// MAPA TECLA → DEDO
// ══════════════════════════════════════════════

const KEY_FINGER = {
  // Fila de números (teclado español latinoamericano)
  '|':['f-pinky-l','L'],'1':['f-pinky-l','L'],'2':['f-ring-l','L'],'3':['f-mid-l','L'],
  '4':['f-index-l','L'],'5':['f-index-l','L'],'6':['f-index-r','R'],'7':['f-index-r','R'],
  '8':['f-mid-r','R'],'9':['f-ring-r','R'],'0':['f-ring-r','R'],"'":['f-pinky-r','R'],'¿':['f-pinky-r','R'],
  // Fila superior
  'q':['f-pinky-l','L'],'w':['f-ring-l','L'],'e':['f-mid-l','L'],'r':['f-index-l','L'],'t':['f-index-l','L'],
  'y':['f-index-r','R'],'u':['f-index-r','R'],'i':['f-mid-r','R'],'o':['f-ring-r','R'],'p':['f-pinky-r','R'],
  '´':['f-pinky-r','R'],'+':['f-pinky-r','R'],
  // Fila central
  'a':['f-pinky-l','L'],'s':['f-ring-l','L'],'d':['f-mid-l','L'],'f':['f-index-l','L'],'g':['f-index-l','L'],
  'h':['f-index-r','R'],'j':['f-index-r','R'],'k':['f-mid-r','R'],'l':['f-ring-r','R'],'ñ':['f-pinky-r','R'],
  '{':['f-pinky-r','R'],'}':['f-pinky-r','R'],
  // Fila inferior
  'z':['f-pinky-l','L'],'x':['f-ring-l','L'],'c':['f-mid-l','L'],'v':['f-index-l','L'],'b':['f-index-l','L'],
  'n':['f-index-r','R'],'m':['f-index-r','R'],',':['f-mid-r','R'],'.':['f-ring-r','R'],'-':['f-pinky-r','R'],
  ' ':['f-thumb','B'],'!':['f-pinky-l','L'],'?':['f-pinky-r','R'],
};
const HOME_ROW_KEYS = new Set(['a','s','d','f','j','k','l','ñ']);

// ══════════════════════════════════════════════
// ESTADO
// ══════════════════════════════════════════════

let currentLesson = null;
let seqIndex = 0;
let itemIndex = 0;
let progress = {};
let currentUser = null;
let speedTimer = null;
let speedTimeLeft = 0;

// ══════════════════════════════════════════════
// AUTH
// ══════════════════════════════════════════════

async function loadUserProgress(username) {
  const snap = await getDoc(doc(db, 'users', username));
  progress = (snap.exists() && snap.data().progress) ? snap.data().progress : {};
}

async function saveProgress() {
  if (!currentUser) return;
  await updateDoc(doc(db, 'users', currentUser), { progress });
}

async function loginUser(username) {
  currentUser = username;
  await loadUserProgress(username);
  $('worlds-username').textContent = `👤 ${username}`;
  showScreen('worlds');
  renderWorldSelect();
}

// Login form
$('btn-login').addEventListener('click', async () => {
  const user = $('login-user').value.trim();
  const pass = $('login-pass').value;
  const err  = $('login-error');
  err.style.color = '#e74c3c';
  err.classList.add('hidden');

  if (!user || !pass) { err.textContent = 'Completá usuario y contraseña.'; err.classList.remove('hidden'); return; }

  const snap = await getDoc(doc(db, 'users', user));
  if (!snap.exists()) { err.textContent = `Usuario "${user}" no encontrado.`; err.classList.remove('hidden'); return; }
  if (snap.data().password !== pass) { err.textContent = 'Contraseña incorrecta.'; err.classList.remove('hidden'); return; }

  $('login-pass').value = '';
  await loginUser(user);
});

['login-user','login-pass'].forEach(id => {
  $(id).addEventListener('keydown', e => { if (e.key === 'Enter') $('btn-login').click(); });
});

// Register form
$('btn-register').addEventListener('click', async () => {
  const user  = $('reg-user').value.trim();
  const pass  = $('reg-pass').value;
  const pass2 = $('reg-pass2').value;
  const err   = $('reg-error');
  if (!user || !pass || !pass2) { err.textContent = 'Completá todos los campos.'; err.classList.remove('hidden'); return; }
  if (user.length < 3) { err.textContent = 'El usuario debe tener al menos 3 caracteres.'; err.classList.remove('hidden'); return; }
  if (pass.length < 4) { err.textContent = 'La contraseña debe tener al menos 4 caracteres.'; err.classList.remove('hidden'); return; }
  if (pass !== pass2) { err.textContent = 'Las contraseñas no coinciden.'; err.classList.remove('hidden'); return; }

  const snap = await getDoc(doc(db, 'users', user));
  if (snap.exists()) { err.textContent = 'Ese nombre de usuario ya existe.'; err.classList.remove('hidden'); return; }

  await setDoc(doc(db, 'users', user), { password: pass, progress: {} });
  err.classList.add('hidden');
  $('reg-pass').value = ''; $('reg-pass2').value = '';
  showLoginForm();
  $('login-user').value = user;
  $('login-error').textContent = '✅ Cuenta creada. ¡Iniciá sesión!';
  $('login-error').style.color = '#27ae60';
  $('login-error').classList.remove('hidden');
});

['reg-user','reg-pass','reg-pass2'].forEach(id => {
  $(id).addEventListener('keydown', e => { if (e.key === 'Enter') $('btn-register').click(); });
});

// Toggle between login / register
$('btn-show-register').addEventListener('click', showRegisterForm);
$('btn-show-login').addEventListener('click', showLoginForm);

function showLoginForm() {
  $('login-form').classList.remove('hidden');
  $('register-form').classList.add('hidden');
  $('login-error').classList.add('hidden');
  $('login-error').style.color = '#e74c3c';
}
function showRegisterForm() {
  $('login-form').classList.add('hidden');
  $('register-form').classList.remove('hidden');
  $('reg-error').classList.add('hidden');
}

// Logout
$('btn-logout').addEventListener('click', () => {
  currentUser = null;
  progress = {};
  $('login-user').value = '';
  $('login-pass').value = '';
  showLoginForm();
  showScreen('login');
});

// ══════════════════════════════════════════════
// SELECCIÓN DE MUNDO
// ══════════════════════════════════════════════

function renderWorldSelect() {
  const beachDone  = [1,2,3,4].filter(id => progress[id] === 'done').length;
  const lagoonDone = [5,6,7,8].filter(id => progress[id] === 'done').length;
  const coveDone   = [9,10,11,12].filter(id => progress[id] === 'done').length;
  $('world-progress-beach').textContent  = beachDone  > 0 ? `${'⭐'.repeat(beachDone)} ${beachDone}/4`  : '';
  $('world-progress-lagoon').textContent = lagoonDone > 0 ? `${'⭐'.repeat(lagoonDone)} ${lagoonDone}/4` : '';
  $('world-progress-cove').textContent   = coveDone   > 0 ? `${'⭐'.repeat(coveDone)} ${coveDone}/4`    : '';
}

$('world-beach').addEventListener('click', () => { renderHome('beach'); showScreen('home'); });
$('world-lagoon').addEventListener('click', () => { renderHome('lagoon'); showScreen('lagoon-home'); });
$('world-cove').addEventListener('click',   () => { renderHome('cove');   showScreen('cove-home'); });
$('btn-world-back-beach').addEventListener('click',  () => { renderWorldSelect(); showScreen('worlds'); });
$('btn-world-back-lagoon').addEventListener('click', () => { renderWorldSelect(); showScreen('worlds'); });
$('btn-world-back-cove').addEventListener('click',   () => { renderWorldSelect(); showScreen('worlds'); });

// ══════════════════════════════════════════════
// PANTALLAS DE INICIO
// ══════════════════════════════════════════════

function renderHome(world) {
  const ids = world === 'beach' ? [1,2,3,4] : world === 'lagoon' ? [5,6,7,8] : [9,10,11,12];
  ids.forEach(id => {
    const el = $(`status-${id}`);
    if (el) el.textContent = progress[id] === 'done' ? '✅' : '';
  });
}

document.querySelectorAll('.lesson-card').forEach(card => {
  card.addEventListener('click', () => startLesson(parseInt(card.dataset.lesson)));
});

$('btn-play-game').addEventListener('click', () => {
  showScreen('game');
  initFishingGame();
});
$('btn-play-bubble-game').addEventListener('click', () => {
  showScreen('bubble-game');
  initBubbleGame();
});
$('btn-play-lava-game').addEventListener('click', () => {
  showScreen('lava-game');
  initLavaGame();
});

$('btn-back').addEventListener('click', () => {
  clearSpeedTimer();
  const world = currentLesson ? currentLesson.world : 'beach';
  stopLesson();
  goHomeForWorld(world);
});
$('btn-game-back').addEventListener('click', () => {
  stopFishingGame();
  showScreen('home');
  renderHome('beach');
});
$('btn-bubble-back').addEventListener('click', () => {
  stopBubbleGame();
  showScreen('lagoon-home');
  renderHome('lagoon');
});
$('btn-lava-back').addEventListener('click', () => {
  stopLavaGame();
  showScreen('cove-home');
  renderHome('cove');
});

function goHomeForWorld(world) {
  if (world === 'lagoon') {
    showScreen('lagoon-home'); renderHome('lagoon');
  } else if (world === 'cove') {
    showScreen('cove-home'); renderHome('cove');
  } else {
    showScreen('home'); renderHome('beach');
  }
}

// ══════════════════════════════════════════════
// TECLADO VISUAL
// ══════════════════════════════════════════════

const KB_LAYOUT = [
  ['|','1','2','3','4','5','6','7','8','9','0',"'",'¿','⌫'],
  ['Tab','q','w','e','r','t','y','u','i','o','p','´','+'],
  ['Caps','a','s','d','f','g','h','j','k','l','ñ','{','}','Enter'],
  ['Shift','z','x','c','v','b','n','m',',','.','-','Shift'],
  ['Space'],
];

function buildKeyboard() {
  const container = $('keyboard-visual');
  container.innerHTML = '';
  KB_LAYOUT.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    row.forEach(k => {
      const keyEl = document.createElement('div');
      keyEl.className = 'key';
      const lower = k.toLowerCase();
      if (k === 'Space')          keyEl.classList.add('space');
      else if (k === 'Shift')     keyEl.classList.add('shift');
      else if (k === 'Enter')     keyEl.classList.add('enter');
      else if (k === 'Caps')      keyEl.classList.add('wide-caps');
      else if (k === 'Tab' || k === '⌫') keyEl.classList.add('wide-15');
      const info = KEY_FINGER[lower] || KEY_FINGER[k];
      if (info) keyEl.classList.add(info[0]);
      if (HOME_ROW_KEYS.has(lower)) keyEl.classList.add('home-row');
      keyEl.textContent = k === 'Space' ? 'Espacio' : k;
      keyEl.dataset.key = lower;
      rowEl.appendChild(keyEl);
    });
    container.appendChild(rowEl);
  });
}

function highlightKey(char) {
  document.querySelectorAll('#keyboard-visual .key').forEach(k => k.classList.remove('highlight'));
  const lower = char.toLowerCase();
  document.querySelectorAll(`#keyboard-visual .key[data-key="${lower}"]`)
    .forEach(k => k.classList.add('highlight'));
  if (char !== char.toLowerCase() || char === '!') {
    document.querySelectorAll('#keyboard-visual .key[data-key="shift"]')
      .forEach(k => k.classList.add('highlight'));
  }
  if (char === '!') {
    document.querySelectorAll('#keyboard-visual .key[data-key="1"]')
      .forEach(k => k.classList.add('highlight'));
  }
}

// ══════════════════════════════════════════════
// GUÍA DE DEDOS
// ══════════════════════════════════════════════

function buildFingerGuide(activeChar) {
  const container = $('finger-guide');
  container.innerHTML = '';
  if (!activeChar) return;
  const info = KEY_FINGER[activeChar.toLowerCase()] || KEY_FINGER[activeChar];
  const activeFingerClass = info ? info[0] : null;

  function makeHand(side) {
    const wrap = document.createElement('div');
    wrap.className = 'hand-diagram';
    const label = document.createElement('div');
    label.className = 'hand-label';
    label.textContent = side === 'left' ? 'MANO IZQUIERDA' : 'MANO DERECHA';
    const fingers = document.createElement('div');
    fingers.className = 'fingers';
    const classes = side === 'left'
      ? ['f-pinky-l','f-ring-l','f-mid-l','f-index-l','f-thumb']
      : ['f-thumb','f-index-r','f-mid-r','f-ring-r','f-pinky-r'];
    const heights = side === 'left' ? [55,65,72,70,42] : [42,70,72,65,55];
    const homeLabels = side === 'left' ? ['A','S','D','F','_'] : ['_','J','K','L','Ñ'];
    classes.forEach((cls, i) => {
      const f = document.createElement('div');
      f.className = `finger ${cls}`;
      f.style.height = heights[i] + 'px';
      const isActive = cls === activeFingerClass;
      const display = isActive ? activeChar.toUpperCase() : homeLabels[i];
      f.textContent = display;
      if (isActive) f.classList.add('active');
      fingers.appendChild(f);
    });
    const palm = document.createElement('div');
    palm.className = `palm ${side === 'right' ? 'right-palm' : ''}`;
    wrap.appendChild(label);
    wrap.appendChild(fingers);
    wrap.appendChild(palm);
    return wrap;
  }

  container.appendChild(makeHand('left'));
  container.appendChild(makeHand('right'));
}

// ══════════════════════════════════════════════
// MOTOR DE LECCIONES
// ══════════════════════════════════════════════

const SPEED_TIME = 8; // segundos por elemento cronometrado (lecciones 8 y 12)

function startLesson(id) {
  currentLesson = LESSONS.find(l => l.id === id);
  seqIndex = 0;
  itemIndex = 0;
  const lessonScreen = $('screen-lesson');
  lessonScreen.className = 'screen';
  if (currentLesson.world === 'lagoon') lessonScreen.classList.add('lagoon-lesson');
  if (currentLesson.world === 'cove')   lessonScreen.classList.add('cove-lesson');
  $('lesson-title').textContent = currentLesson.title;
  $('lesson-instruction').innerHTML = currentLesson.instruction;
  $('typing-input').style.display = '';
  showScreen('lesson');
  buildKeyboard();
  loadSequence();
}

function stopLesson() {
  clearSpeedTimer();
  currentLesson = null;
  $('typing-input').value = '';
}

function totalItems() {
  return currentLesson.sequences.reduce((s, sq) => s + sq.items.length, 0);
}
function itemsDone() {
  let done = 0;
  for (let i = 0; i < seqIndex; i++) done += currentLesson.sequences[i].items.length;
  return done + itemIndex;
}

function loadSequence() {
  if (seqIndex >= currentLesson.sequences.length) { lessonComplete(); return; }
  const seq = currentLesson.sequences[seqIndex];
  $('lesson-instruction').innerHTML = `<b>Lección ${currentLesson.id}:</b> ${seq.prompt}`;
  loadItem();
}

function loadItem() {
  clearSpeedTimer();
  const seq = currentLesson.sequences[seqIndex];
  if (!seq || itemIndex >= seq.items.length) {
    seqIndex++;
    itemIndex = 0;
    loadSequence();
    return;
  }
  const word = seq.items[itemIndex];
  renderTargetText(word);
  $('typing-input').value = '';
  $('typing-input').focus();
  $('lesson-feedback').textContent = '';
  updateProgress();
  highlightKey(word[0]);
  buildFingerGuide(word[0]);

  if (currentLesson.id === 8 || currentLesson.id === 12) startSpeedTimer(word);
}

function renderTargetText(word) {
  const target = $('target-text');
  target.innerHTML = '';
  [...word].forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'char ' + (i === 0 ? 'current' : 'pending');
    span.textContent = ch === ' ' ? '\u00a0' : ch;
    target.appendChild(span);
  });
}

function updateProgress() {
  $('lesson-progress-fill').style.width = (itemsDone() / totalItems() * 100) + '%';
}

// ── Temporizador de velocidad (lección 8) ────────────────────
function startSpeedTimer(word) {
  speedTimeLeft = SPEED_TIME;
  updateTimerDisplay();
  speedTimer = setInterval(() => {
    speedTimeLeft--;
    updateTimerDisplay();
    if (speedTimeLeft <= 0) {
      clearSpeedTimer();
      $('lesson-feedback').textContent = '⏱ ¡Muy lento! El siguiente…';
      $('lesson-feedback').style.color = '#e74c3c';
      $('typing-input').value = '';
      itemIndex++;
      setTimeout(() => loadItem(), 800);
    }
  }, 1000);
}

function clearSpeedTimer() {
  if (speedTimer) { clearInterval(speedTimer); speedTimer = null; }
  speedTimeLeft = 0;
  const el = $('speed-timer');
  if (el) el.classList.add('hidden');
}

function updateTimerDisplay() {
  const el = $('speed-timer');
  if (!el) return;
  el.textContent = `⏱ ${speedTimeLeft}s`;
  el.className = 'speed-timer-widget' + (speedTimeLeft <= 3 ? ' urgent' : '');
}

// ── Entrada de escritura ──────────────────────────────
$('typing-input').addEventListener('input', handleTypingInput);
$('typing-input').addEventListener('keydown', e => { if (e.key === 'Enter') e.preventDefault(); });

function handleTypingInput() {
  if (!currentLesson) return;
  const seq = currentLesson.sequences[seqIndex];
  if (!seq) return;
  const word = seq.items[itemIndex];
  const typed = $('typing-input').value;
  const chars = $('target-text').querySelectorAll('.char');

  [...word].forEach((ch, i) => {
    const span = chars[i];
    span.className = 'char';
    if (i < typed.length)       span.classList.add(typed[i] === ch ? 'correct' : 'wrong');
    else if (i === typed.length) span.classList.add('current');
    else                         span.classList.add('pending');
  });

  if (typed.length < word.length) {
    highlightKey(word[typed.length]);
    buildFingerGuide(word[typed.length]);
  }

  if (typed.length > 0 && typed[typed.length - 1] !== word[typed.length - 1]) {
    $('typing-input').classList.add('error');
    setTimeout(() => $('typing-input').classList.remove('error'), 300);
  }

  if (typed === word) {
    const wasSpeed = currentLesson.id === 8;
    const timeBonus = speedTimeLeft;
    clearSpeedTimer();
    $('lesson-feedback').textContent = wasSpeed ? `⚡ ${timeBonus >= 6 ? '¡Rapidísimo!' : timeBonus >= 4 ? '¡Rápido!' : '¡Bien!'}` : '✅ ¡Muy bien!';
    $('lesson-feedback').style.color = wasSpeed ? '#FFE066' : '';
    $('typing-input').value = '';
    itemIndex++;
    setTimeout(() => loadItem(), 400);
  }
}

function lessonComplete() {
  clearSpeedTimer();
  progress[currentLesson.id] = 'done';
  saveProgress(); // async fire-and-forget
  const world = currentLesson.world;
  const isCove   = world === 'cove';
  const isLagoon = world === 'lagoon';
  const emoji = isCove ? '🌙 ¡Astronauta! 🚀' : isLagoon ? '✨ ¡Magia! ✨' : '🏔️ ¡Muy bien! 🌟';
  const worldLabel = isCove ? 'La Luna' : isLagoon ? 'Disney' : 'las Sierras';
  const btnClass = isCove ? 'cove-btn' : isLagoon ? 'lagoon-btn' : '';
  $('lesson-instruction').innerHTML =
    `<b>🎉 ¡Lección Completada!</b><br>¡Terminaste <b>${currentLesson.title}</b>! ¡Excelente trabajo!`;
  $('target-text').innerHTML = emoji;
  $('typing-input').style.display = 'none';
  $('keyboard-visual').innerHTML = '';
  $('finger-guide').innerHTML = '';
  $('lesson-progress-fill').style.width = '100%';
  $('lesson-feedback').innerHTML =
    `<br><button class="btn-primary ${btnClass}" id="btn-lesson-done">← Volver a ${worldLabel}</button>`;
  $('btn-lesson-done').addEventListener('click', () => {
    stopLesson();
    goHomeForWorld(world);
  });
}

// ══════════════════════════════════════════════
// JUEGO DE PESCA (Playa)
// ══════════════════════════════════════════════

const FISHING_WORDS = [
  'sol','rio','luz','paz','sal','ala','pan','sur',
  'cerro','pino','roca','agua','niebla','prado','arroyo',
  'sierra','cumbre','condor','ladera','cascada','sendero',
  'silla','losa','dial','fila','kilo','saldo',
  'valle','bosque','nieve','piedra','cielo',
];

let fishingState = null;
let fishingFrame = null;

function initFishingGame() {
  const canvas = $('game-canvas');
  canvas.width  = canvas.offsetWidth  || window.innerWidth;
  canvas.height = canvas.offsetHeight || (window.innerHeight - 160);

  fishingState = { score:0, lives:3, fish:[], particles:[], frameCount:0, over:false };
  $('game-score').textContent = '0';
  updateFishingLives();
  $('game-over-screen').classList.add('hidden');
  $('game-input').value = '';
  $('game-input').focus();
  spawnFish();
  if (fishingFrame) cancelAnimationFrame(fishingFrame);
  fishingLoop();
}

function stopFishingGame() {
  if (fishingFrame) cancelAnimationFrame(fishingFrame);
  fishingFrame = null;
}

function spawnFish() {
  if (!fishingState || fishingState.over) return;
  const canvas = $('game-canvas');
  const word = FISHING_WORDS[Math.floor(Math.random() * FISHING_WORDS.length)];
  const speed = 0.4 + Math.random() * 0.3 + fishingState.score * 0.02;
  const hue = Math.random() * 360;
  fishingState.fish.push({
    word, x: canvas.width + 60,
    y: 55 + Math.random() * (canvas.height * 0.58),
    speed, size: 22 + word.length * 2.5,
    color: `hsl(${hue},65%,58%)`,
    darkColor: `hsl(${hue},65%,38%)`,
    wobble: Math.random() * Math.PI * 2,
  });
}

function fishingLoop() {
  if (!fishingState || fishingState.over) return;
  const canvas = $('game-canvas');
  const ctx = canvas.getContext('2d');
  fishingState.frameCount++;

  if (fishingState.frameCount % Math.max(40, 90 - fishingState.score * 2) === 0) spawnFish();

  // Sierra sky
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, '#87CEEB'); grad.addColorStop(0.6, '#c5e8b0'); grad.addColorStop(1, '#5aaa40');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Background mountains
  [[0.05,0.7,0.22],[0.2,0.55,0.28],[0.45,0.65,0.20],[0.65,0.58,0.25],[0.82,0.68,0.18]].forEach(([xr,hr,wr]) => {
    const mx = xr * canvas.width, mh = hr * canvas.height * 0.7, mw = wr * canvas.width;
    ctx.beginPath(); ctx.moveTo(mx, canvas.height - mh); ctx.lineTo(mx - mw/2, canvas.height); ctx.lineTo(mx + mw/2, canvas.height); ctx.closePath();
    ctx.fillStyle = `hsl(110,35%,${30 + xr*15}%)`; ctx.fill();
  });

  // Ground
  ctx.fillStyle = '#4a8a30';
  ctx.fillRect(0, canvas.height - 30, canvas.width, 30);

  // Clouds (particles)
  if (fishingState.frameCount % 15 === 0) {
    fishingState.particles.push({
      x: canvas.width + 60, y: 30 + Math.random() * 80,
      r: 18 + Math.random() * 20, vy: 0, life: 1,
    });
  }
  fishingState.particles = fishingState.particles.filter(p => p.life > 0 && p.x > -80);
  fishingState.particles.forEach(p => {
    p.x -= 0.4; p.life = p.x > -80 ? 1 : 0;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fill();
  });

  const typed = $('game-input').value.toLowerCase();
  const escaped = [];
  fishingState.fish = fishingState.fish.filter(f => {
    f.x -= f.speed; f.wobble += 0.04;
    const fy = f.y + Math.sin(f.wobble) * 5;
    const flapAngle = Math.sin(f.wobble * 3) * 0.45;
    const matched = typed.length > 0 && f.word.startsWith(typed);
    const bodyColor = matched ? '#FFE066' : f.color;
    const darkColor = matched ? '#FFB700' : f.darkColor;
    const s = f.size;

    ctx.save(); ctx.translate(f.x, fy);

    // Flip so bird faces left (direction of travel)
    ctx.save(); ctx.scale(-1, 1);

    // Body
    ctx.beginPath();
    ctx.ellipse(-s*0.1, 0, s*0.55, s*0.28, 0, 0, Math.PI*2);
    ctx.fillStyle = bodyColor; ctx.fill();

    // Tail feathers (now trailing on the right after flip)
    ctx.beginPath();
    ctx.moveTo(-s*0.55, 0);
    ctx.lineTo(-s*0.9, -s*0.22);
    ctx.lineTo(-s*0.62, -s*0.06);
    ctx.lineTo(-s*0.9, s*0.22);
    ctx.closePath();
    ctx.fillStyle = darkColor; ctx.fill();

    // Back wing
    ctx.save(); ctx.rotate(-flapAngle * 0.6);
    ctx.beginPath();
    ctx.moveTo(-s*0.05, 0);
    ctx.quadraticCurveTo(-s*0.1, -s*0.6, s*0.3, -s*0.45);
    ctx.quadraticCurveTo(s*0.15, -s*0.15, -s*0.05, 0);
    ctx.fillStyle = darkColor; ctx.fill();
    ctx.restore();

    // Front wing
    ctx.save(); ctx.rotate(-flapAngle);
    ctx.beginPath();
    ctx.moveTo(-s*0.05, 0);
    ctx.quadraticCurveTo(-s*0.05, -s*0.7, s*0.38, -s*0.5);
    ctx.quadraticCurveTo(s*0.2, -s*0.1, -s*0.05, 0);
    ctx.fillStyle = bodyColor; ctx.fill();
    ctx.restore();

    // Beak
    ctx.beginPath();
    ctx.moveTo(s*0.44, -s*0.05);
    ctx.lineTo(s*0.72, 0);
    ctx.lineTo(s*0.44, s*0.08);
    ctx.closePath();
    ctx.fillStyle = '#f0a830'; ctx.fill();

    // Eye
    ctx.beginPath(); ctx.arc(s*0.28, -s*0.08, s*0.08, 0, Math.PI*2);
    ctx.fillStyle = 'white'; ctx.fill();
    ctx.beginPath(); ctx.arc(s*0.30, -s*0.08, s*0.045, 0, Math.PI*2);
    ctx.fillStyle = '#111'; ctx.fill();

    ctx.restore(); // end scale(-1,1)

    // Word label — drawn without flip so text reads normally
    ctx.font = `bold ${matched?13:11}px monospace`; ctx.textAlign = 'center';
    const matchLen = matched ? typed.length : 0;
    const before = f.word.slice(0, matchLen), after = f.word.slice(matchLen);
    const totalW = ctx.measureText(f.word).width;
    let cx = -totalW / 2;
    if (before) { ctx.fillStyle='#FFE066'; ctx.textAlign='left'; ctx.fillText(before, cx, s*0.38+16); cx+=ctx.measureText(before).width; }
    if (after)  { ctx.fillStyle='white';   ctx.textAlign='left'; ctx.fillText(after,  cx, s*0.38+16); }

    ctx.restore();
    if (f.x < -80) { escaped.push(f); return false; }
    return true;
  });

  if (escaped.length > 0) {
    fishingState.lives = Math.max(0, fishingState.lives - escaped.length);
    updateFishingLives();
    if (fishingState.lives <= 0) { endFishingGame(); return; }
  }

  // Eagle silhouette at top
  ctx.font = '28px serif'; ctx.textAlign = 'center';
  ctx.fillText('🦅', canvas.width / 2, 34);

  fishingFrame = requestAnimationFrame(fishingLoop);
}

$('game-input').addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !fishingState || fishingState.over) return;
  const typed = $('game-input').value.trim().toLowerCase();
  if (!typed) return;
  const idx = fishingState.fish.findIndex(f => f.word === typed);
  if (idx !== -1) {
    fishingState.fish.splice(idx, 1);
    fishingState.score++;
    $('game-score').textContent = fishingState.score;
    $('game-input').value = '';
    $('game-input').classList.add('correct-flash');
    setTimeout(() => $('game-input').classList.remove('correct-flash'), 300);
  } else {
    $('game-input').classList.add('wrong-flash');
    setTimeout(() => { $('game-input').classList.remove('wrong-flash'); $('game-input').value = ''; }, 300);
  }
});

function updateFishingLives() {
  let s = '';
  for (let i = 0; i < 3; i++) s += i < fishingState.lives ? '❤️' : '🖤';
  $('game-lives').textContent = s;
}
function endFishingGame() {
  fishingState.over = true;
  if (fishingFrame) cancelAnimationFrame(fishingFrame);
  $('final-score').textContent = fishingState.score;
  $('game-over-screen').classList.remove('hidden');
}
$('btn-restart').addEventListener('click', () => initFishingGame());
$('btn-game-home').addEventListener('click', () => { stopFishingGame(); showScreen('home'); renderHome('beach'); });

// ══════════════════════════════════════════════
// JUEGO REVENTAR BURBUJAS (Laguna)
// ══════════════════════════════════════════════

const BUBBLE_WORDS = [
  // cortas
  'Sol','Rio','Luz','Paz','Sal','Ala','Pan','Sur',
  'Magia','Varita','Hada','Elsa','Mickey','Simba',
  // medias
  'Castillo','Princesa','Dragon','Vuelo','Baile','Cancion',
  'Hechizo','Estrella','Donald','Minnie','Moana',
  // largas
  'Encantado','Brillante','Increible','Maravilloso',
  'Cantando','Volando','Bailando','Corriendo','Saltando',
];

let bubbleState = null;
let bubbleFrame = null;

function initBubbleGame() {
  const canvas = $('bubble-canvas');
  canvas.width  = canvas.offsetWidth  || window.innerWidth;
  canvas.height = canvas.offsetHeight || (window.innerHeight - 160);

  bubbleState = { score:0, lives:3, bubbles:[], stars:[], frameCount:0, over:false };
  $('bubble-score').textContent = '0';
  updateBubbleLives();
  $('bubble-over-screen').classList.add('hidden');
  $('bubble-input').value = '';
  $('bubble-input').focus();
  spawnBubble();
  if (bubbleFrame) cancelAnimationFrame(bubbleFrame);
  bubbleLoop();
}

function stopBubbleGame() {
  if (bubbleFrame) cancelAnimationFrame(bubbleFrame);
  bubbleFrame = null;
}

function spawnBubble() {
  if (!bubbleState || bubbleState.over) return;
  const canvas = $('bubble-canvas');
  const pool = BUBBLE_WORDS.filter(w => {
    if (bubbleState.score < 5)  return w.length <= 4;
    if (bubbleState.score < 12) return w.length <= 6;
    return true;
  });
  const word = pool[Math.floor(Math.random() * pool.length)];
  const r = 34 + word.length * 4;
  const speed = 0.35 + Math.random() * 0.25 + bubbleState.score * 0.015;
  bubbleState.bubbles.push({
    word, r,
    x: r + Math.random() * (canvas.width - r * 2),
    y: canvas.height + r,
    speed,
    hue: Math.random() * 360,
    wobble: Math.random() * Math.PI * 2,
    pop: false, popFrame: 0,
  });
}

function bubbleLoop() {
  if (!bubbleState || bubbleState.over) return;
  const canvas = $('bubble-canvas');
  const ctx = canvas.getContext('2d');
  bubbleState.frameCount++;

  if (bubbleState.frameCount % Math.max(55, 100 - bubbleState.score * 2) === 0) spawnBubble();

  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#070312');
  bg.addColorStop(0.5, '#120525');
  bg.addColorStop(1, '#1a0a3a');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);

  if (bubbleState.frameCount % 8 === 0 && bubbleState.stars.length < 60) {
    bubbleState.stars.push({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: Math.random()*1.5, twinkle: Math.random()*Math.PI*2 });
  }
  bubbleState.stars.forEach(s => {
    s.twinkle += 0.05;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    ctx.fillStyle = `rgba(255,255,255,${0.4+Math.sin(s.twinkle)*0.4})`; ctx.fill();
  });

  const glow = ctx.createRadialGradient(canvas.width/2, canvas.height, 10, canvas.width/2, canvas.height, canvas.width*0.6);
  glow.addColorStop(0, 'rgba(155,89,182,0.18)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, canvas.width, canvas.height);

  const typed = $('bubble-input').value;
  const escaped = [];

  bubbleState.bubbles = bubbleState.bubbles.filter(b => {
    if (b.pop) {
      b.popFrame++;
      drawPopEffect(ctx, b);
      return b.popFrame < 18;
    }
    b.y -= b.speed;
    b.wobble += 0.02;
    const bx = b.x + Math.sin(b.wobble) * 10;
    const matched = typed.length > 0 && b.word.toLowerCase().startsWith(typed.toLowerCase());

    ctx.save();
    ctx.translate(bx, b.y);

    const bubbleGrad = ctx.createRadialGradient(-b.r*0.3, -b.r*0.3, b.r*0.05, 0, 0, b.r);
    bubbleGrad.addColorStop(0, matched ? 'rgba(255,220,255,0.9)' : 'rgba(255,255,255,0.55)');
    bubbleGrad.addColorStop(0.6, matched ? `hsla(${b.hue},80%,70%,0.5)` : `hsla(${b.hue},70%,60%,0.35)`);
    bubbleGrad.addColorStop(1,   matched ? `hsla(${b.hue},90%,50%,0.8)` : `hsla(${b.hue},70%,40%,0.55)`);
    ctx.beginPath(); ctx.arc(0, 0, b.r, 0, Math.PI*2);
    ctx.fillStyle = bubbleGrad; ctx.fill();
    ctx.strokeStyle = matched ? `hsl(${b.hue},100%,80%)` : `hsla(${b.hue},80%,70%,0.7)`;
    ctx.lineWidth = matched ? 2.5 : 1.5; ctx.stroke();

    ctx.beginPath(); ctx.arc(-b.r*0.32, -b.r*0.32, b.r*0.22, 0, Math.PI*2);
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fill();

    const matchLen = matched ? typed.length : 0;
    const before = b.word.slice(0, matchLen), after = b.word.slice(matchLen);
    ctx.font = `bold ${Math.max(11, Math.min(15, b.r*0.42))}px monospace`;
    const totalW = ctx.measureText(b.word).width;
    let cx = -totalW / 2;
    if (before) {
      ctx.fillStyle = matched ? '#FFE066' : 'white';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(before, cx, 0); cx += ctx.measureText(before).width;
    }
    if (after) {
      ctx.fillStyle = 'white';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(after, cx, 0);
    }
    ctx.restore();

    if (b.y + b.r < 0) { escaped.push(b); return false; }
    return true;
  });

  if (escaped.length > 0) {
    bubbleState.lives = Math.max(0, bubbleState.lives - escaped.length);
    updateBubbleLives();
    if (bubbleState.lives <= 0) { endBubbleGame(); return; }
  }

  bubbleFrame = requestAnimationFrame(bubbleLoop);
}

function drawPopEffect(ctx, b) {
  const progress = b.popFrame / 18;
  const alpha = 1 - progress;
  const scale = 1 + progress * 0.8;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = `hsl(${b.hue},100%,80%)`;
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const len = b.r * 0.6 * scale;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle)*b.r*0.5, Math.sin(angle)*b.r*0.5);
    ctx.lineTo(Math.cos(angle)*(b.r*0.5+len), Math.sin(angle)*(b.r*0.5+len));
    ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(0, 0, b.r * scale, 0, Math.PI*2);
  ctx.strokeStyle = `hsla(${b.hue},100%,90%,${alpha})`;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.restore();
}

$('bubble-input').addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !bubbleState || bubbleState.over) return;
  const typed = $('bubble-input').value.trim();
  if (!typed) return;
  const idx = bubbleState.bubbles.findIndex(b => !b.pop && b.word.toLowerCase() === typed.toLowerCase());
  if (idx !== -1) {
    bubbleState.bubbles[idx].pop = true;
    bubbleState.bubbles[idx].popFrame = 0;
    bubbleState.score++;
    $('bubble-score').textContent = bubbleState.score;
    $('bubble-input').value = '';
    $('bubble-input').classList.add('correct-flash');
    setTimeout(() => $('bubble-input').classList.remove('correct-flash'), 300);
  } else {
    $('bubble-input').classList.add('wrong-flash');
    setTimeout(() => { $('bubble-input').classList.remove('wrong-flash'); $('bubble-input').value = ''; }, 300);
  }
});

function updateBubbleLives() {
  let s = '';
  for (let i = 0; i < 3; i++) s += i < bubbleState.lives ? '❤️' : '🖤';
  $('bubble-lives').textContent = s;
}
function endBubbleGame() {
  bubbleState.over = true;
  if (bubbleFrame) cancelAnimationFrame(bubbleFrame);
  $('bubble-final-score').textContent = bubbleState.score;
  $('bubble-over-screen').classList.remove('hidden');
}
$('btn-bubble-restart').addEventListener('click', () => initBubbleGame());
$('btn-bubble-home').addEventListener('click', () => { stopBubbleGame(); showScreen('lagoon-home'); renderHome('lagoon'); });

// ══════════════════════════════════════════════
// JUEGO ESQUIVA LA LAVA (Cueva Campeón)
// ══════════════════════════════════════════════

const LAVA_WORDS = [
  // cortas
  'luna','nave','gema','roca','gris','fria','vacio','cielo','orbita','polvo',
  // medias
  'crater','modulo','cohete','escudo','oxigeno','gravedad','satelite','rapido',
  // largas
  'astronauta','alunizaje','constelacion','explorador','cosmonauta','universo',
  // mezcla con números/símbolos
  '3 gemas','5 rocas','10 estrellas','nivel 9','luna 3',
  // oraciones
  'Ve rapido!','Escribe ya!','Aterriza!','Mantente firme.','Puedes hacerlo!',
];

let lavaState = null;
let lavaFrame = null;

function initLavaGame() {
  const canvas = $('lava-canvas');
  canvas.width  = canvas.offsetWidth  || window.innerWidth;
  canvas.height = canvas.offsetHeight || (window.innerHeight - 160);

  lavaState = { score:0, lives:3, rocks:[], sparks:[], frameCount:0, over:false };
  $('lava-score').textContent = '0';
  updateLavaLives();
  $('lava-over-screen').classList.add('hidden');
  $('lava-input').value = '';
  $('lava-input').focus();
  spawnRock();
  if (lavaFrame) cancelAnimationFrame(lavaFrame);
  lavaLoop();
}

function stopLavaGame() {
  if (lavaFrame) cancelAnimationFrame(lavaFrame);
  lavaFrame = null;
}

function spawnRock() {
  if (!lavaState || lavaState.over) return;
  const canvas = $('lava-canvas');
  const pool = LAVA_WORDS.filter(w => {
    if (lavaState.score < 5)  return w.length <= 5;
    if (lavaState.score < 12) return w.length <= 8;
    return true;
  });
  const word = pool[Math.floor(Math.random() * pool.length)];
  const r = 28 + word.length * 4;
  const speed = 0.5 + Math.random() * 0.4 + lavaState.score * 0.025;
  // Pre-generate jagged outline: 10 vertices with random radii
  const numPts = 10;
  const pts = Array.from({length: numPts}, (_, i) => {
    const angle = (i / numPts) * Math.PI * 2;
    const jag = r * (0.75 + Math.random() * 0.35);
    return { angle, r: jag };
  });
  lavaState.rocks.push({
    word, r,
    w: r * 2, h: r * 2, // kept for crash detection
    x: Math.random() * (canvas.width - r*2 - 20) + r + 10,
    y: -r - 10,
    speed,
    hue: 200 + Math.random() * 40, // blue-grey for space rocks
    pts,
    rot: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.012,
    crack: false, crackFrame: 0,
  });
}

function lavaLoop() {
  if (!lavaState || lavaState.over) return;
  const canvas = $('lava-canvas');
  const ctx = canvas.getContext('2d');
  lavaState.frameCount++;

  if (lavaState.frameCount % Math.max(50, 100 - lavaState.score * 3) === 0) spawnRock();

  // Moon space background
  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#03001a');
  bg.addColorStop(0.7, '#0a0530');
  bg.addColorStop(1, '#1a1860');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Stars (stored as sparks with isStar flag)
  if (lavaState.frameCount % 4 === 0 && lavaState.sparks.filter(s => s.isStar).length < 80) {
    lavaState.sparks.push({ isStar:true, x:Math.random()*canvas.width, y:Math.random()*(canvas.height*0.7), r:Math.random()*1.5+0.5, life:1, twinkle:Math.random()*Math.PI*2, vx:0, vy:0 });
  }
  lavaState.sparks = lavaState.sparks.filter(s => s.life > 0);
  lavaState.sparks.forEach(s => {
    if (s.isStar) {
      s.twinkle += 0.04;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,255,${0.4+Math.sin(s.twinkle)*0.4})`; ctx.fill();
    } else {
      s.x += s.vx; s.y += s.vy; s.vy += 0.03; s.life -= 0.02;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(200,210,255,${s.life})`; ctx.fill();
    }
  });

  // Moon surface floor
  const moonGrad = ctx.createLinearGradient(0, canvas.height - 50, 0, canvas.height);
  moonGrad.addColorStop(0, '#3a3880');
  moonGrad.addColorStop(1, '#1a1860');
  ctx.fillStyle = moonGrad;
  ctx.fillRect(0, canvas.height - 50, canvas.width, 50);
  ctx.fillStyle = `rgba(124,131,214,${0.2 + Math.sin(lavaState.frameCount * 0.05) * 0.1})`;
  ctx.fillRect(0, canvas.height - 54, canvas.width, 8);

  // Craters
  [[0.1,0.92,18],[0.35,0.95,12],[0.6,0.91,22],[0.82,0.94,15]].forEach(([xr,yr,cr]) => {
    ctx.beginPath(); ctx.ellipse(xr*canvas.width, yr*canvas.height, cr, cr*0.5, 0, 0, Math.PI*2);
    ctx.fillStyle = '#2a2860'; ctx.fill();
    ctx.strokeStyle = '#4a4890'; ctx.lineWidth = 1; ctx.stroke();
  });

  // Moon dust on rock hit (added in crashed section below)

  const typed = $('lava-input').value.toLowerCase();
  const crashed = [];

  lavaState.rocks = lavaState.rocks.filter(r => {
    if (r.crack) {
      r.crackFrame++;
      drawRockCrack(ctx, r);
      return r.crackFrame < 20;
    }

    r.y += r.speed;
    const matched = typed.length > 0 && r.word.toLowerCase().startsWith(typed.toLowerCase());

    r.rot += r.rotSpeed;

    ctx.save();
    ctx.translate(r.x, r.y);

    // Drop shadow
    ctx.save(); ctx.translate(3, 5);
    ctx.beginPath();
    r.pts.forEach((p, i) => {
      const x = Math.cos(p.angle + r.rot) * p.r;
      const y = Math.sin(p.angle + r.rot) * p.r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fill();
    ctx.restore();

    // Asteroid body with radial gradient
    ctx.beginPath();
    r.pts.forEach((p, i) => {
      const x = Math.cos(p.angle + r.rot) * p.r;
      const y = Math.sin(p.angle + r.rot) * p.r;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.closePath();
    const rockGrad = ctx.createRadialGradient(-r.r*0.3, -r.r*0.3, 2, 0, 0, r.r * 1.1);
    rockGrad.addColorStop(0, matched ? '#FFE066' : `hsl(${r.hue},25%,62%)`);
    rockGrad.addColorStop(1, matched ? '#c07800' : `hsl(${r.hue},20%,28%)`);
    ctx.fillStyle = rockGrad; ctx.fill();
    if (matched) {
      ctx.strokeStyle = '#FFE066'; ctx.lineWidth = 2.5;
      ctx.shadowColor = '#FFB700'; ctx.shadowBlur = 14;
      ctx.stroke(); ctx.shadowBlur = 0;
    }

    // Small crater details
    [[-r*0.25, -r*0.2, r*0.12], [r*0.2, r*0.15, r*0.09], [-r*0.1, r*0.28, r*0.07]].forEach(([cx2, cy2, cr2]) => {
      ctx.beginPath(); ctx.arc(cx2, cy2, cr2, 0, Math.PI*2);
      ctx.fillStyle = `hsla(${r.hue},15%,18%,0.65)`; ctx.fill();
      ctx.strokeStyle = `hsla(${r.hue},15%,55%,0.4)`; ctx.lineWidth = 0.8; ctx.stroke();
    });

    // Word label centred on asteroid
    const matchLen = matched ? typed.length : 0;
    const before = r.word.slice(0, matchLen), after = r.word.slice(matchLen);
    const fontSize = Math.max(10, Math.min(14, (r.r * 1.6) / Math.max(r.word.length * 0.7, 1)));
    ctx.font = `bold ${fontSize}px monospace`;
    const totalW = ctx.measureText(r.word).width;
    let cx = -totalW / 2;
    ctx.textBaseline = 'middle';
    if (before) {
      ctx.fillStyle = '#FFE066'; ctx.textAlign = 'left';
      ctx.fillText(before, cx, 0); cx += ctx.measureText(before).width;
    }
    if (after) {
      ctx.fillStyle = 'white'; ctx.textAlign = 'left';
      ctx.fillText(after, cx, 0);
    }
    ctx.restore();

    if (r.y + r.r >= canvas.height - 50) {
      crashed.push(r); return false;
    }
    return true;
  });

  if (crashed.length > 0) {
    lavaState.lives = Math.max(0, lavaState.lives - crashed.length);
    updateLavaLives();
    crashed.forEach(r => {
      for (let i = 0; i < 12; i++) {
        lavaState.sparks.push({
          isStar: false,
          x: r.x, y: canvas.height - 50,
          vx: (Math.random()-0.5)*5, vy: -(2+Math.random()*4),
          life: 1, r: 2+Math.random()*3,
        });
      }
    });
    if (lavaState.lives <= 0) { endLavaGame(); return; }
  }

  lavaFrame = requestAnimationFrame(lavaLoop);
}

function drawRockCrack(ctx, r) {
  const p = r.crackFrame / 20;
  ctx.save();
  ctx.translate(r.x, r.y);
  ctx.globalAlpha = 1 - p;
  const scale = 1 + p * 0.6;
  ctx.scale(scale, scale);
  ctx.beginPath();
  r.pts.forEach((pt, i) => {
    const x = Math.cos(pt.angle + r.rot) * pt.r;
    const y = Math.sin(pt.angle + r.rot) * pt.r;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.fillStyle = `hsl(${r.hue},30%,${55 + p*30}%)`; ctx.fill();
  for (let i = 0; i < 6; i++) {
    const angle = (i/6)*Math.PI*2 + p;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle)*r.r*0.9*p, Math.sin(angle)*r.r*0.9*p);
    ctx.strokeStyle = '#FFE066'; ctx.lineWidth = 1.5; ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
}

$('lava-input').addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !lavaState || lavaState.over) return;
  const typed = $('lava-input').value.trim().toLowerCase();
  if (!typed) return;
  const idx = lavaState.rocks.findIndex(r => !r.crack && r.word.toLowerCase() === typed);
  if (idx !== -1) {
    lavaState.rocks[idx].crack = true;
    lavaState.rocks[idx].crackFrame = 0;
    lavaState.score++;
    $('lava-score').textContent = lavaState.score;
    $('lava-input').value = '';
    $('lava-input').classList.add('correct-flash');
    setTimeout(() => $('lava-input').classList.remove('correct-flash'), 300);
  } else {
    $('lava-input').classList.add('wrong-flash');
    setTimeout(() => { $('lava-input').classList.remove('wrong-flash'); $('lava-input').value = ''; }, 300);
  }
});

function updateLavaLives() {
  let s = '';
  for (let i = 0; i < 3; i++) s += i < lavaState.lives ? '❤️' : '🖤';
  $('lava-lives').textContent = s;
}
function endLavaGame() {
  lavaState.over = true;
  if (lavaFrame) cancelAnimationFrame(lavaFrame);
  $('lava-final-score').textContent = lavaState.score;
  $('lava-over-screen').classList.remove('hidden');
}
$('btn-lava-restart').addEventListener('click', () => initLavaGame());
$('btn-lava-home').addEventListener('click', () => { stopLavaGame(); showScreen('cove-home'); renderHome('cove'); });

// ══════════════════════════════════════════════
// INICIO
// ══════════════════════════════════════════════
// Login screen is already active via HTML
