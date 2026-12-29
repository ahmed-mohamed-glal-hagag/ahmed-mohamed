let ctx = null;
let soundOn = true;

export function setSound(on) { soundOn = on; }
export function isSoundOn() { return soundOn; }

export function unlock() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
  } catch (e) { /* audio unavailable */ }
}

function env(node, t0, peak, dur) {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  node.connect(g);
  g.connect(ctx.destination);
  return g;
}

function tone(freq, t0, dur, type, peak) {
  const osc = ctx.createOscillator();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  env(osc, t0, peak == null ? 0.16 : peak, dur);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
  return osc;
}

function ready() {
  if (!soundOn) return false;
  if (!ctx) unlock();
  return !!ctx && ctx.state !== 'closed';
}

export const sfx = {
  tap() {
    if (!ready()) return;
    const t = ctx.currentTime;
    tone(520, t, 0.08, 'triangle', 0.07);
  },
  correct() {
    if (!ready()) return;
    const t = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((f, i) => tone(f, t + i * 0.085, 0.24, 'triangle', 0.13));
    tone(1046.5, t + 0.26, 0.34, 'sine', 0.08);
  },
  wrong() {
    if (!ready()) return;
    const t = ctx.currentTime;
    const o = tone(320, t, 0.18, 'sine', 0.11);
    o.frequency.exponentialRampToValueAtTime(230, t + 0.18);
    const o2 = tone(300, t + 0.14, 0.22, 'sine', 0.09);
    o2.frequency.exponentialRampToValueAtTime(210, t + 0.36);
  },
  star() {
    if (!ready()) return;
    const t = ctx.currentTime;
    [1046.5, 1567.98].forEach((f, i) => tone(f, t + i * 0.06, 0.5, 'sine', 0.09));
  },
  unlock() {
    if (!ready()) return;
    const t = ctx.currentTime;
    const o = tone(392, t, 0.5, 'triangle', 0.1);
    o.frequency.exponentialRampToValueAtTime(784, t + 0.45);
  },
  win() {
    if (!ready()) return;
    const t = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(f, t + i * 0.12, 0.4, 'triangle', 0.12));
    [523.25, 659.25, 783.99].forEach((f) => tone(f, t + 0.66, 0.9, 'sine', 0.07));
  },
};

let voices = [];
function loadVoices() {
  try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() || [] : []; } catch (e) { voices = []; }
}

export function speechSupport() {
  if (!('speechSynthesis' in window)) return { ok: false, reason: 'unsupported' };
  loadVoices();
  if (!voices.length) return { ok: false, reason: 'no-voices' };
  const arabic = voices.filter((v) => /^ar/i.test(v.lang || ''));
  return arabic.length ? { ok: true, voice: arabic[0] } : { ok: false, reason: 'no-arabic' };
}

let voicesBound = false;
export function speak(text, onFail) {
  if (!soundOn) { if (onFail) onFail('muted'); return; }
  if (!('speechSynthesis' in window)) { if (onFail) onFail('unsupported'); return; }
  try {
    const synth = window.speechSynthesis;
    if (!voicesBound) {
      voicesBound = true;
      if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices);
    }
    loadVoices();
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    u.rate = 0.82;
    u.pitch = 1.05;
    const arabic = voices.filter((v) => /^ar/i.test(v.lang || ''));
    if (arabic.length) u.voice = arabic[0];
    let spoke = false;
    u.onstart = () => { spoke = true; };
    u.onerror = () => { if (!spoke && onFail) onFail('error'); };
    synth.speak(u);
    if (!voices.length) {
      setTimeout(() => { if (!spoke && onFail) onFail('no-voices'); }, 700);
    }
  } catch (e) {
    if (onFail) onFail('error');
  }
}

export function cancelSpeech() {
  try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
}
