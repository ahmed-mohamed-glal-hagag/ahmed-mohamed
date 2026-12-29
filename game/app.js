import { islands, islandById, TOTAL_CHALLENGES, PRAISE, RETRY } from './data.js';
import { character, avatar, star, lock, speaker, back, soundIcon, check, cross, trophy } from './art.js';
import { sfx, speak, unlock, setSound, isSoundOn, cancelSpeech, speechSupport } from './audio.js';

const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
const ar = (n) => String(n).split('').map((d) => AR_DIGITS[Number(d)] || d).join('');
const MAX_STARS = islands.length * 3;

const mem = {};
const store = {
  get(key, fallback) {
    if (mem[key] !== undefined) return mem[key];
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  },
  set(key, value) {
    mem[key] = value;
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* sandboxed: memory only */ }
  },
};

const state = {
  screen: 'splash',
  islandId: null,
  index: 0,
  stars: store.get('rg.stars.v1', {}),
  sound: store.get('rg.sound.v1', true),
  firstTry: 0,
  attempts: 0,
  solved: [],
  feedback: null,
  order: [],
  chosen: null,
  reveal: false,
  flashWord: false,
};

let root = null;
let toastTimer = null;

/* ---------------- helpers ---------------- */

const totalStars = () => Object.values(state.stars).reduce((a, b) => a + b, 0);
const isUnlocked = (id) => id === 1 || (state.stars[id - 1] || 0) >= 1;
const currentIsland = () => islandById(state.islandId);
const currentChallenge = () => {
  const isl = currentIsland();
  return isl ? isl.challenges[state.index] : null;
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function showToast(msg) {
  const el = root.querySelector('.rg-toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
}

function starsFor(firstTryCorrect) {
  if (firstTryCorrect >= 6) return 3;
  if (firstTryCorrect >= 4) return 2;
  return 1;
}

function starRow(count, cls) {
  let out = '<div class="rg-stars">';
  for (let i = 0; i < 3; i += 1) out += star(i < count, cls);
  return `${out}</div>`;
}

/* ---------------- scenery ---------------- */

function scenery() {
  return `<div class="rg-scenery" aria-hidden="true">
    <div class="rg-sun"></div>
    <div class="rg-cloud rg-cloud-a"></div>
    <div class="rg-cloud rg-cloud-b"></div>
    <div class="rg-sea"></div>
  </div>`;
}

function topbar(title, opts) {
  const o = opts || {};
  const left = o.back
    ? `<button class="rg-iconbtn" data-action="${o.backAction || 'back'}" aria-label="رجوع">${back()}</button>`
    : '<span style="width:48px"></span>';
  const right = o.sound
    ? `<button class="rg-iconbtn" data-action="toggle-sound" aria-label="الصوت">${soundIcon(isSoundOn())}</button>`
    : '<span style="width:48px"></span>';
  return `<div class="rg-topbar">${left}<div class="rg-title">${title}</div>${right}</div>`;
}

/* ---------------- screens ---------------- */

function screenSplash() {
  const stars = totalStars();
  const started = stars > 0;
  const letters = 'بطل القراءة'.split(' ').map((word, i) => `<span style="animation-delay:${(i * 0.12).toFixed(2)}s">${word}</span>`).join(' ');
  return `<div class="rg-stage">
    <div class="rg-splash">
      <div class="rg-kicker">لعبة قراءة للصغار</div>
      <h1 class="rg-h1">${letters}</h1>
      <div class="rg-sub">مغامرة الجزر الخمس</div>
      <div class="rg-hero">${character('arnoub')}</div>
      <div class="rg-counts">
        <span>${ar(islands.length)} جزر</span>
        <span>${ar(TOTAL_CHALLENGES)} تحدي</span>
        <span>${ar(MAX_STARS)} نجمة</span>
      </div>
      <div class="rg-splash-cta">
        <button class="rg-btn rg-btn--primary" data-action="start">${started ? 'كمّل المغامرة' : 'يلا نبدأ'}</button>
      </div>
      ${started ? `<div class="rg-hint">معاك ${ar(stars)} نجمة من ${ar(MAX_STARS)}</div>` : '<div class="rg-hint">اختار جزيرتك وابدأ التحدي</div>'}
    </div>
    <div class="rg-toast" role="status"></div>
  </div>`;
}

function screenMap() {
  const rows = islands.map((isl, i) => {
    const unlocked = isUnlocked(isl.id);
    const earned = state.stars[isl.id] || 0;
    const isNext = unlocked && earned === 0;
    const node = `<div class="rg-node-wrap">
        <button class="rg-node ${unlocked ? '' : 'rg-node--locked'} ${isNext ? 'rg-node--next' : ''}"
          data-action="island" data-id="${isl.id}" ${unlocked ? '' : 'disabled'}
          aria-label="${isl.name}${unlocked ? '' : ' مقفولة'}">
          ${avatar(isl.guide, 'rg-node-art')}
          ${unlocked ? '' : `<span class="rg-lock">${lock()}</span>`}
        </button>
        <span class="rg-node-badge">${ar(isl.id)}</span>
      </div>`;
    const card = `<div class="rg-node-body"><div class="rg-node-card">
        <p class="rg-node-name">${isl.name}</p>
        <p class="rg-node-skill">${isl.skill}</p>
        ${starRow(earned)}
      </div></div>`;
    return `<div class="rg-node-row" style="--i:${i}">${node}${card}</div>`;
  }).join('');

  return `<div class="rg-stage">
    ${topbar(`<span class="rg-pill">${star(1)}${ar(totalStars())} / ${ar(MAX_STARS)}</span>`, { sound: true })}
    <div class="rg-scroll">
      <div class="rg-map-head">
        <h2 class="rg-map-title">اختار الجزيرة</h2>
        <p class="rg-map-note">كل جزيرة فيها مهارة جديدة</p>
      </div>
      <div class="rg-path">${rows}</div>
    </div>
    <div class="rg-toast" role="status"></div>
  </div>`;
}

function screenIntro() {
  const isl = currentIsland();
  const lines = isl.intro.map((l) => `<p>${l}</p>`).join('');
  return `<div class="rg-stage">
    ${topbar(isl.name, { back: true, sound: true })}
    <div class="rg-scroll rg-scroll--center">
      <div class="rg-center-wrap">
      <div class="rg-guide">
        <div class="rg-guide-top">
          <div class="rg-guide-art">${character(isl.guide)}</div>
          <span class="rg-chip">${isl.guideName}</span>
        </div>
        <div class="rg-bubble">${lines}</div>
      </div>
      <div class="rg-example">
        <p class="rg-example-label">مثال مع ${isl.guideName}</p>
        <p class="rg-example-word">${isl.example.word}</p>
        <p class="rg-example-note">${isl.example.note}</p>
        <div class="rg-row" style="margin-top:10px">
          <button class="rg-speak" data-action="speak" data-text="${isl.example.word}">${speaker()} اسمع المثال</button>
        </div>
      </div>
      </div>
    </div>
    <div class="rg-intro-cta">
      <button class="rg-btn rg-btn--primary" data-action="play">يلا نلعب</button>
    </div>
    <div class="rg-toast" role="status"></div>
  </div>`;
}

function progressDots() {
  const isl = currentIsland();
  let out = '<div class="rg-progress">';
  isl.challenges.forEach((c, i) => {
    const done = state.solved.includes(i);
    out += `<span class="rg-dot ${done ? 'is-done' : ''} ${i === state.index ? 'is-now' : ''}"></span>`;
  });
  return `${out}</div>`;
}

function optionButton(text, i, extra) {
  return `<button class="rg-opt ${extra || ''}" data-action="answer-choice" data-i="${i}">
    <span class="rg-opt-badge">${ar(i + 1)}</span><span>${text}</span></button>`;
}

function optionClass(ch, i) {
  const f = state.feedback;
  if (f && f.good && state.chosen === i) return 'is-right';
  if (f && !f.good && !f.canRetry) return i === ch.answer ? 'is-right' : (state.chosen === i ? 'is-wrong' : 'is-dim');
  if (f && !f.good && state.chosen === i) return 'is-wrong';
  if (state.reveal && i === ch.answer) return 'is-right';
  return '';
}

function answersBlock(ch) {
  if (ch.type === 'choice') {
    return `<div class="rg-answers">${ch.options.map((o, i) => optionButton(o, i, optionClass(ch, i))).join('')}</div>`;
  }
  if (ch.type === 'tiles') {
    return `<div class="rg-tiles">${ch.tiles.map((t, i) => `<button class="rg-tile ${optionClass(ch, i)}" data-action="answer-tile" data-i="${i}">${t}</button>`).join('')}</div>`;
  }
  if (ch.type === 'spot') {
    return `<div class="rg-wordline">${ch.word}</div>
      <div class="rg-tiles" style="margin-top:16px">${ch.options.map((t, i) => `<button class="rg-tile ${optionClass(ch, i)}" data-action="answer-spot" data-i="${i}">${t}</button>`).join('')}</div>`;
  }
  if (ch.type === 'listen') {
    return `<div class="rg-row" style="justify-content:center;flex-wrap:wrap;margin-bottom:14px">
        <button class="rg-speak" data-action="speak" data-text="${ch.speak}">${speaker()} اسمع الكلمة</button>
        <button class="rg-speak" data-action="flash" data-text="${ch.speak}">${speaker()} شوفها بسرعة</button>
      </div>
      ${state.flashWord ? `<div class="rg-wordline rg-flash">${ch.speak}</div>` : ''}
      <div class="rg-answers">${ch.options.map((o, i) => optionButton(o, i, optionClass(ch, i))).join('')}</div>`;
  }
  if (ch.type === 'order') {
    const placed = state.order.map((idx) => `<span class="rg-slot is-filled" data-action="unplace" data-i="${idx}">${ch.letters[idx]}</span>`).join('');
    const empty = Array.from({ length: ch.letters.length - state.order.length }, () => '<span class="rg-slot"></span>').join('');
    const tiles = ch.letters.map((t, i) => `<button class="rg-tile ${state.order.includes(i) ? 'is-used' : ''}" data-action="place" data-i="${i}">${t}</button>`).join('');
    return `<p class="rg-order-hint">دوس على الحروف بالترتيب</p>
      <div class="rg-slots" id="rg-slots">${placed}${empty}</div>
      <div class="rg-tiles">${tiles}</div>`;
  }
  return '';
}

function screenPlay() {
  const isl = currentIsland();
  const ch = currentChallenge();
  const stimulus = ch.stimulus
    ? `<div class="rg-stimulus">${ch.stimulus.map((s) => `<span class="rg-seg">${s}</span>`).join('')}</div>`
    : '';
  const speakBtn = ch.speak && ch.type === 'choice'
    ? `<div class="rg-row" style="margin-top:12px"><button class="rg-speak" data-action="speak" data-text="${ch.speak}">${speaker()} اسمعها</button></div>`
    : '';
  return `<div class="rg-stage">
    ${topbar(isl.name, { back: true, sound: true })}
    ${progressDots()}
    <div class="rg-scroll rg-scroll--center">
      <div class="rg-center-wrap">
      <div class="rg-q-card">
        <p class="rg-q">${ch.prompt}</p>
        ${stimulus}
        ${speakBtn}
      </div>
      ${answersBlock(ch)}
      </div>
    </div>
    ${feedbackBlock()}
    <div class="rg-toast" role="status"></div>
  </div>`;
}

function feedbackBlock() {
  const f = state.feedback;
  if (!f) return '';
  const action = f.good ? 'next' : (f.canRetry ? 'retry' : 'next');
  const label = f.good ? 'يلا كمان' : (f.canRetry ? 'جرّب تاني' : 'يلا كمان');
  return `<div class="rg-feedback is-open ${f.good ? 'is-good' : 'is-bad'}" role="dialog" aria-live="polite">
    <div class="rg-fb-head">${f.good ? check('rg-fb-icon') : cross('rg-fb-icon')}<p class="rg-fb-title">${f.title}</p></div>
    <p class="rg-fb-text">${f.text}</p>
    <button class="rg-btn ${f.good ? 'rg-btn--mint' : 'rg-btn--primary'}" data-action="${action}">${label}</button>
  </div>`;
}

function screenIslandDone() {
  const isl = currentIsland();
  const earned = state.stars[isl.id] || 0;
  const last = isl.id === islands.length;
  return `<div class="rg-stage">
    ${topbar(isl.name, { sound: true })}
    <div class="rg-center">
      <div class="rg-big-stars">${[0, 1, 2].map((i) => star(i < earned)).join('')}</div>
      <h2 class="rg-done-title">خلصت الجزيرة!</h2>
      <p class="rg-done-text">${isl.name}<br>${earned === 3 ? 'كل الإجابات صح من أول مرة. تحفة!' : earned === 2 ? 'شغل حلو! جرّب تاني عشان تاخد التلات نجوم.' : 'خدت نجمة! جرّب تاني عشان تاخد أكتر.'}</p>
      <div class="rg-actions">
        ${last ? '<button class="rg-btn rg-btn--primary" data-action="final">شوف النهاية</button>'
          : `<button class="rg-btn rg-btn--primary" data-action="next-island">الجزيرة الجاية</button>
             <button class="rg-btn rg-btn--ghost" data-action="back">رجوع للجزر</button>`}
      </div>
    </div>
    <div class="rg-toast" role="status"></div>
  </div>`;
}

function screenFinal() {
  const stars = totalStars();
  return `<div class="rg-stage">
    ${topbar('نهاية المغامرة', { sound: true })}
    <div class="rg-confetti" id="rg-confetti"></div>
    <div class="rg-center">
      <div class="rg-trophy">${trophy()}</div>
      <h2 class="rg-done-title">أنت بطل القراءة!</h2>
      <p class="rg-done-text">خلصت الجزر الخمسة كلها وحليت ${ar(TOTAL_CHALLENGES)} تحدي.<br>معاك ${ar(stars)} نجمة من ${ar(MAX_STARS)}.</p>
      <div class="rg-actions">
        <button class="rg-btn rg-btn--primary" data-action="map">شوف الجزر</button>
        <button class="rg-btn rg-btn--ghost" data-action="restart">ابدأ من الأول</button>
      </div>
    </div>
    <div class="rg-toast" role="status"></div>
  </div>`;
}

/* ---------------- render ---------------- */

function render() {
  let html = '';
  if (state.screen === 'splash') html = screenSplash();
  else if (state.screen === 'map') html = screenMap();
  else if (state.screen === 'intro') html = screenIntro();
  else if (state.screen === 'play') html = screenPlay();
  else if (state.screen === 'islandDone') html = screenIslandDone();
  else if (state.screen === 'final') html = screenFinal();
  root.innerHTML = `<div class="rg-app" data-screen="${state.screen}">${scenery()}${html}</div>`;
  if (state.screen === 'final') confetti();
}

function confetti() {
  const host = root.querySelector('#rg-confetti');
  if (!host) return;
  const colors = ['#FFC94D', '#FF6F61', '#4ED3A0', '#8B6CF0', '#3FA9F5', '#FF8FB1'];
  let html = '';
  for (let i = 0; i < 44; i += 1) {
    const left = Math.round(Math.random() * 100);
    const delay = (Math.random() * 1.6).toFixed(2);
    const dur = (1.9 + Math.random() * 1.6).toFixed(2);
    const color = colors[i % colors.length];
    html += `<i style="left:${left}%;background:${color};animation-duration:${dur}s;animation-delay:${delay}s"></i>`;
  }
  host.innerHTML = html;
}

/* ---------------- game logic ---------------- */

function startIsland(id) {
  state.islandId = id;
  state.index = 0;
  state.firstTry = 0;
  state.solved = [];
  state.attempts = 0;
  state.feedback = null;
  state.reveal = false;
  state.order = [];
  state.chosen = null;
  state.screen = 'intro';
  render();
}

function beginPlay() {
  state.index = 0;
  state.solved = [];
  state.firstTry = 0;
  state.attempts = 0;
  state.reveal = false;
  state.feedback = null;
  state.order = [];
  state.chosen = null;
  state.screen = 'play';
  render();
}

function judge(correct, ch) {
  if (correct) {
    if (state.attempts === 0) state.firstTry += 1;
    if (!state.solved.includes(state.index)) state.solved.push(state.index);
    state.feedback = { good: true, title: pick(PRAISE), text: ch.why, canRetry: false };
    sfx.correct();
  } else {
    state.attempts += 1;
    if (state.attempts === 1) {
      state.feedback = { good: false, title: pick(RETRY), text: ch.hint, canRetry: true };
    } else {
      state.reveal = true;
      state.feedback = { good: false, title: 'شوف الإجابة الصح', text: ch.why, canRetry: false };
    }
    sfx.wrong();
  }
  render();
}

function advance() {
  state.feedback = null;
  state.reveal = false;
  state.attempts = 0;
  state.order = [];
  state.chosen = null;
  const isl = currentIsland();
  if (state.index + 1 >= isl.challenges.length) {
    const earned = starsFor(state.firstTry);
    const prev = state.stars[isl.id] || 0;
    if (earned > prev) state.stars = { ...state.stars, [isl.id]: earned };
    store.set('rg.stars.v1', state.stars);
    state.screen = 'islandDone';
    sfx.star();
    if (earned === 3) setTimeout(() => sfx.win(), 260);
  } else {
    state.index += 1;
    state.screen = 'play';
  }
  render();
}

function retry() {
  state.feedback = null;
  state.order = [];
  state.chosen = null;
  render();
}

/* ---------------- events ---------------- */

function onAnswerChoice(i) {
  const ch = currentChallenge();
  if (state.feedback && (state.feedback.good || !state.feedback.canRetry)) return;
  state.chosen = i;
  judge(i === ch.answer, ch);
}

function onAnswerTile(i) {
  const ch = currentChallenge();
  if (state.feedback && (state.feedback.good || !state.feedback.canRetry)) return;
  state.chosen = i;
  judge(i === ch.answer, ch);
}

function onPlace(i) {
  const ch = currentChallenge();
  if (state.order.includes(i)) return;
  state.order.push(i);
  sfx.tap();
  const joined = state.order.map((idx) => ch.letters[idx]).join('');
  if (state.order.length === ch.letters.length) {
    render();
    const ok = joined === ch.answer;
    setTimeout(() => {
      if (ok) {
        judge(true, ch);
      } else {
        state.order = [];
        judge(false, ch);
      }
    }, 180);
    return;
  }
  render();
}

function onUnplace(i) {
  state.order = state.order.filter((idx) => idx !== i);
  sfx.tap();
  render();
}

function onClick(ev) {
  const el = ev.target.closest('[data-action]');
  if (!el) return;
  const action = el.getAttribute('data-action');
  const ch = currentChallenge();
  switch (action) {
    case 'start':
      unlock(); sfx.tap(); state.screen = 'map'; render(); break;
    case 'island': {
      const id = Number(el.getAttribute('data-id'));
      unlock();
      if (!isUnlocked(id)) return;
      sfx.tap();
      startIsland(id);
      break;
    }
    case 'play':
      unlock(); sfx.tap(); beginPlay(); break;
    case 'back':
      cancelSpeech(); sfx.tap(); state.screen = 'map'; state.feedback = null; render(); break;
    case 'map':
      sfx.tap(); state.screen = 'map'; render(); break;
    case 'next':
      sfx.tap(); advance(); break;
    case 'retry':
      sfx.tap(); retry(); break;
    case 'next-island':
      sfx.tap();
      if (state.islandId < islands.length) startIsland(state.islandId + 1);
      else { state.screen = 'final'; render(); }
      break;
    case 'final':
      sfx.tap(); sfx.win(); state.screen = 'final'; render(); break;
    case 'restart':
      state.stars = {}; store.set('rg.stars.v1', {}); state.islandId = null;
      sfx.tap(); state.screen = 'splash'; render(); break;
    case 'toggle-sound': {
      const on = !isSoundOn();
      setSound(on);
      state.sound = on;
      store.set('rg.sound.v1', on);
      if (on) { unlock(); sfx.tap(); } else { cancelSpeech(); }
      render();
      break;
    }
    case 'answer-choice': onAnswerChoice(Number(el.getAttribute('data-i'))); break;
    case 'answer-tile': onAnswerTile(Number(el.getAttribute('data-i'))); break;
    case 'answer-spot': onAnswerTile(Number(el.getAttribute('data-i'))); break;
    case 'place': onPlace(Number(el.getAttribute('data-i'))); break;
    case 'unplace': onUnplace(Number(el.getAttribute('data-i'))); break;
    case 'speak': {
      unlock();
      const text = el.getAttribute('data-text');
      speak(text, (reason) => {
        if (reason === 'no-voices' || reason === 'no-arabic' || reason === 'unsupported') {
          showToast('الصوت مش متاح على الجهاز، استخدم زر شوفها بسرعة');
        }
      });
      break;
    }
    case 'flash': {
      const text = el.getAttribute('data-text');
      state.flashWord = true;
      render();
      setTimeout(() => { state.flashWord = false; if (state.screen === 'play') render(); }, 1100);
      break;
    }
    default: break;
  }
  if (ch && action && action.startsWith('answer')) {
    // handled above
  }
}

export function boot(node) {
  root = node;
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
  document.title = 'بطل القراءة: مغامرة الجزر الخمس';
  setSound(state.sound);
  root.addEventListener('click', onClick);
  render();

  window.__rg = {
    state,
    go: (screen) => { state.screen = screen; render(); },
    startIsland,
    beginPlay,
    advance,
    retry,
    answer: (i) => onAnswerChoice(i),
    place: (i) => onPlace(i),
    snapshot: () => ({
      screen: state.screen,
      island: state.islandId,
      index: state.index,
      solved: state.solved.slice(),
      firstTry: state.firstTry,
      stars: { ...state.stars },
      total: totalStars(),
      feedback: state.feedback,
      order: state.order.slice(),
      chosen: state.chosen,
      toast: (root.querySelector('.rg-toast') || {}).textContent || '',
    }),
  };
}
