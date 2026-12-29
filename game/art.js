const INK = '#241E3A';

const wrap = (vb, inner, cls) =>
  `<svg class="${cls || ''}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${inner}</svg>`;

function arnoub() {
  return wrap('0 0 200 214', `
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="100" cy="178" rx="46" ry="32" fill="#FFF6EC"/>
    <ellipse cx="74" cy="200" rx="16" ry="10" fill="#FFF6EC"/>
    <ellipse cx="126" cy="200" rx="16" ry="10" fill="#FFF6EC"/>
    <g transform="rotate(-13 76 58)">
      <rect x="62" y="16" width="30" height="80" rx="15" fill="#FFF6EC"/>
      <rect x="70" y="26" width="14" height="58" rx="7" fill="#FFC2CE" stroke="none"/>
    </g>
    <g transform="rotate(13 126 58)">
      <rect x="108" y="16" width="30" height="80" rx="15" fill="#FFF6EC"/>
      <rect x="116" y="26" width="14" height="58" rx="7" fill="#FFC2CE" stroke="none"/>
    </g>
    <circle cx="100" cy="112" r="52" fill="#FFF6EC"/>
    <ellipse cx="64" cy="126" rx="11" ry="7" fill="#FFB3C4" stroke="none"/>
    <ellipse cx="136" cy="126" rx="11" ry="7" fill="#FFB3C4" stroke="none"/>
    <circle cx="82" cy="104" r="8.5" fill="${INK}" stroke="none"/>
    <circle cx="118" cy="104" r="8.5" fill="${INK}" stroke="none"/>
    <circle cx="79" cy="101" r="2.8" fill="#fff" stroke="none"/>
    <circle cx="115" cy="101" r="2.8" fill="#fff" stroke="none"/>
    <path d="M100 121 l-9 -7 h18 z" fill="#FF8FB1" stroke="none"/>
    <path d="M100 126 q-8 10 -15 2M100 126 q8 10 15 2" fill="none" stroke-width="4"/>
    <path d="M60 116 l-16 -4M60 124 l-16 4M140 116 l16 -4M140 124 l16 4" stroke-width="3.5" fill="none"/>
  </g>`);
}

function nuqta() {
  return wrap('0 0 200 200', `
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="68" cy="30" r="8" fill="#FFC94D"/>
    <circle cx="100" cy="20" r="9" fill="#FFC94D"/>
    <circle cx="132" cy="30" r="8" fill="#FFC94D"/>
    <circle cx="100" cy="112" r="62" fill="#6B4FE0"/>
    <ellipse cx="72" cy="186" rx="15" ry="9" fill="#6B4FE0"/>
    <ellipse cx="128" cy="186" rx="15" ry="9" fill="#6B4FE0"/>
    <path d="M162 150 q22 6 16 22 q-4 12 -16 8" fill="#6B4FE0"/>
    <circle cx="80" cy="100" r="15" fill="#fff"/>
    <circle cx="120" cy="100" r="15" fill="#fff"/>
    <circle cx="80" cy="102" r="7" fill="${INK}" stroke="none"/>
    <circle cx="120" cy="102" r="7" fill="${INK}" stroke="none"/>
    <circle cx="77" cy="99" r="2.4" fill="#fff" stroke="none"/>
    <circle cx="117" cy="99" r="2.4" fill="#fff" stroke="none"/>
    <path d="M84 128 q16 15 32 0" fill="none" stroke="#fff" stroke-width="6"/>
    <ellipse cx="60" cy="126" rx="10" ry="6" fill="#FF8FB1" stroke="none" opacity=".85"/>
    <ellipse cx="140" cy="126" rx="10" ry="6" fill="#FF8FB1" stroke="none" opacity=".85"/>
  </g>`);
}

function qatqut() {
  return wrap('0 0 220 190', `
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="62" cy="42" r="13" fill="#fff"/>
    <circle cx="80" cy="24" r="9" fill="#fff"/>
    <rect x="52" y="62" width="24" height="42" rx="7" fill="#4A4166"/>
    <rect x="36" y="100" width="112" height="46" rx="23" fill="#FF9F45"/>
    <rect x="44" y="110" width="96" height="10" rx="5" fill="#FFC94D" stroke="none"/>
    <rect x="132" y="44" width="66" height="102" rx="17" fill="#FF6F61"/>
    <rect x="146" y="58" width="38" height="28" rx="9" fill="#C6EEFF"/>
    <circle cx="154" cy="104" r="7.5" fill="${INK}" stroke="none"/>
    <circle cx="176" cy="104" r="7.5" fill="${INK}" stroke="none"/>
    <circle cx="151" cy="101" r="2.6" fill="#fff" stroke="none"/>
    <circle cx="173" cy="101" r="2.6" fill="#fff" stroke="none"/>
    <path d="M154 120 q11 10 22 0" fill="none" stroke-width="4.5"/>
    <circle cx="70" cy="152" r="19" fill="#4A4166"/>
    <circle cx="70" cy="152" r="7" fill="#fff"/>
    <circle cx="114" cy="152" r="19" fill="#4A4166"/>
    <circle cx="114" cy="152" r="7" fill="#fff"/>
    <circle cx="166" cy="152" r="23" fill="#4A4166"/>
    <circle cx="166" cy="152" r="8" fill="#fff"/>
  </g>`);
}

function hirba() {
  return wrap('0 0 230 190', `
  <defs><linearGradient id="rg-hirba" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#7BE8C0"/><stop offset="1" stop-color="#23B37F"/>
  </linearGradient></defs>
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M44 128 c-26 -4 -34 -34 -12 -44 c16 -7 30 6 22 18 c-6 9 -18 6 -17 -3" fill="none" stroke-width="11"/>
    <ellipse cx="118" cy="110" rx="66" ry="44" fill="url(#rg-hirba)"/>
    <path d="M74 74 l12 -22 l12 22 z" fill="#23B37F"/>
    <path d="M100 66 l14 -26 l14 26 z" fill="#23B37F"/>
    <path d="M128 72 l13 -22 l11 22 z" fill="#23B37F"/>
    <circle cx="186" cy="86" r="34" fill="#57D9A3"/>
    <path d="M188 84 q26 4 22 18 q-4 12 -22 6" fill="#57D9A3"/>
    <circle cx="188" cy="78" r="17" fill="#fff"/>
    <circle cx="190" cy="79" r="9" fill="${INK}" stroke="none"/>
    <circle cx="186" cy="75" r="3" fill="#fff" stroke="none"/>
    <path d="M200 106 q10 6 2 12" fill="none" stroke-width="4"/>
    <ellipse cx="96" cy="152" rx="20" ry="11" fill="#23B37F"/>
    <ellipse cx="140" cy="152" rx="20" ry="11" fill="#23B37F"/>
    <circle cx="86" cy="104" r="5" fill="#FF8FB1" stroke="none" opacity=".9"/>
    <circle cx="104" cy="92" r="4" fill="#FFC94D" stroke="none"/>
    <circle cx="126" cy="120" r="4" fill="#FFC94D" stroke="none"/>
  </g>`);
}

function babo() {
  return wrap('0 0 200 220', `
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <rect x="64" y="150" width="16" height="56" rx="8" fill="#3FA9F5"/>
    <rect x="92" y="156" width="16" height="54" rx="8" fill="#FF6F61"/>
    <rect x="120" y="150" width="16" height="52" rx="8" fill="#3FA9F5"/>
    <ellipse cx="100" cy="140" rx="48" ry="52" fill="#FFC94D"/>
    <ellipse cx="70" cy="138" rx="20" ry="32" fill="#3FA9F5" transform="rotate(12 70 138)"/>
    <path d="M64 120 q18 16 0 34" fill="none" stroke="#fff" stroke-width="4"/>
    <circle cx="100" cy="72" r="42" fill="#FFC94D"/>
    <ellipse cx="82" cy="34" rx="9" ry="15" fill="#FF6F61" transform="rotate(-18 82 34)"/>
    <ellipse cx="100" cy="28" rx="9" ry="16" fill="#FF6F61"/>
    <ellipse cx="118" cy="34" rx="9" ry="15" fill="#FF6F61" transform="rotate(18 118 34)"/>
    <circle cx="112" cy="66" r="11" fill="#fff"/>
    <circle cx="114" cy="67" r="6" fill="${INK}" stroke="none"/>
    <circle cx="111" cy="64" r="2" fill="#fff" stroke="none"/>
    <path d="M86 78 q16 4 16 16 q0 12 -16 12 q-12 0 -12 -14 q0 -14 12 -14 z" fill="#FF8A5B"/>
    <path d="M86 92 q8 6 16 0" fill="none" stroke-width="4"/>
    <ellipse cx="120" cy="150" rx="14" ry="22" fill="#FF9F45"/>
  </g>`);
}

export const CHARACTERS = { arnoub, nuqta, qatqut, hirba, babo };

const AVATAR_VB = {
  arnoub: '28 4 144 168',
  nuqta: '26 6 148 158',
  qatqut: '18 12 188 168',
  hirba: '44 24 182 146',
  babo: '42 6 118 150',
};

export function avatar(id, cls) {
  const fn = CHARACTERS[id] || arnoub;
  let out = fn();
  const vb = AVATAR_VB[id];
  if (vb) out = out.replace(/viewBox="[^"]+"/, `viewBox="${vb}"`);
  return cls ? out.replace('<svg class="', `<svg class="${cls} `) : out;
}

export function character(id, cls) {
  const fn = CHARACTERS[id] || arnoub;
  const out = fn();
  return cls ? out.replace('<svg class="', `<svg class="${cls} `) : out;
}

export function star(filled, cls) {
  const fill = filled ? '#FFC94D' : 'rgba(255,255,255,.85)';
  const stroke = filled ? INK : 'rgba(36,30,58,.3)';
  return wrap('0 0 24 24', `<path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5L2.5 9.5l6.6-.9z" fill="${fill}" stroke="${stroke}" stroke-width="1.8" stroke-linejoin="round"/>`, cls);
}

export function lock(cls) {
  return wrap('0 0 24 24', `<g fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="#fff" stroke="${INK}"/><path d="M8 10.5V8a4 4 0 018 0v2.5" stroke="${INK}"/><circle cx="12" cy="15.5" r="1.6" fill="${INK}" stroke="none"/></g>`, cls);
}

export function speaker(cls) {
  return wrap('0 0 24 24', `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12"/></g>`, cls);
}

export function back(cls) {
  return wrap('0 0 24 24', `<path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, cls);
}

export function soundIcon(on, cls) {
  const waves = on ? `<path d="M15.5 8.5a5 5 0 010 7M18.5 6a9 9 0 010 12"/>` : `<path d="M16 9.5l5 5M21 9.5l-5 5"/>`;
  return wrap('0 0 24 24', `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3l4.5-4v13L7 14.5H4z" fill="currentColor"/>${waves}</g>`, cls);
}

export function check(cls) {
  return wrap('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#4ED3A0" stroke="${INK}" stroke-width="3.5"/><path d="M14 25l7 7 14-15" fill="none" stroke="#0B3B2C" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, cls);
}

export function cross(cls) {
  return wrap('0 0 48 48', `<circle cx="24" cy="24" r="21" fill="#FFC1A8" stroke="${INK}" stroke-width="3.5"/><path d="M17 17l14 14M31 17L17 31" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`, cls);
}

export function trophy(cls) {
  return wrap('0 0 220 220', `
  <g stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M62 40h96v34c0 30-21 52-48 52s-48-22-48-52z" fill="#FFC94D"/>
    <path d="M62 48H38c-4 0-6 3-6 7 0 22 14 34 34 34" fill="none" stroke-width="6"/>
    <path d="M158 48h24c4 0 6 3 6 7 0 22-14 34-34 34" fill="none" stroke-width="6"/>
    <rect x="100" y="126" width="20" height="34" rx="6" fill="#FFC94D"/>
    <rect x="70" y="160" width="80" height="22" rx="9" fill="#FF9F45"/>
    <path d="M110 62l5 11 12 1.6-8.8 8.4 2.2 12L110 89.4 99.6 95l2.2-12L93 74.6l12-1.6z" fill="#fff" stroke-width="3"/>
    <circle cx="76" cy="196" r="6" fill="#FF6F61"/>
    <circle cx="110" cy="200" r="6" fill="#3FA9F5"/>
    <circle cx="144" cy="196" r="6" fill="#4ED3A0"/>
  </g>`);
}
