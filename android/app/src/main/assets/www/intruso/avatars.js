// ---------- personagens ----------
// 20 convidados da festa desenhados em SVG (os 12 primeiros são livres; os 8 últimos são desbloqueados jogando. Total precisa bater com AVATAR_TOTAL em server.js).
const INK = '#17143F';
const ln = `stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const th = `fill="none" ${ln}`;
const sk = `stroke="${INK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const dot = (x, y, r = 2.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`;

// Peças do busto: cabelo de trás, ombros (roupa), pescoço, rosto, cabelo da frente e acessórios.
const PELE = ['#F6D2B0', '#E0AC80', '#B87A4E', '#8A5634', '#5E3A24'];
const ombros = (cor, gola = '') => `<path d="M8 66Q9 49 32 48Q55 49 56 66z" fill="${cor}" ${sk}/>${gola}`;
const pescoco = (p) => `<path d="M27 40v9q5 4 10 0v-9z" fill="${p}" ${sk}/>`;
const cabeca = (p) => `<ellipse cx="32" cy="30" rx="12.5" ry="14.5" fill="${p}" ${sk}/>`;
const olhos = `${dot(27, 30, 1.9)}${dot(37, 30, 1.9)}`;
const sobr = `<path d="M24.5 25.5l5-1M34.5 24.5l5 1" ${th}/>`;
const nariz = `<path d="M32 31v4.5h-2" ${th}/>`;
const BOCA = { reta: `<path d="M28.5 39.5h7" ${th}/>`, riso: `<path d="M28 39q4 2.5 8 0" ${th}/>`, malandra: `<path d="M28 40q5 1 8.5-2" ${th}/>` };
const rosto = (boca = 'riso', o = olhos) => sobr + o + nariz + BOCA[boca];
const oculosEscuros = `<path d="M21.5 27.5h21v3q0 4.5-4.5 4.5h-3.5q-3 0-3-3.5q0 3.5-3 3.5h-3.5q-4 0-3.5-4.5z" fill="${INK}"/><path d="M24 29l3 0" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/>`;
const oculos = `<circle cx="27" cy="30" r="4.2" fill="none" ${ln}/><circle cx="37" cy="30" r="4.2" fill="none" ${ln}/><path d="M31.2 30h1.6" ${th}/>${dot(27, 30, 1.7)}${dot(37, 30, 1.7)}`;
const pessoa = (p, roupa, { tras = '', frente = '', boca, olho, extra = '', gola = '' } = {}) =>
  tras + ombros(roupa, gola) + pescoco(p) + cabeca(p) + rosto(boca, olho) + frente + extra;

const AVATARS = [
  { name: 'Detetive', bg: '#BFE3FF', art: pessoa(PELE[0], '#C9A46A', {
    gola: `<path d="M22 50l10 12 10-12M32 62v4" ${th}/>`, boca: 'malandra',
    frente: `<path d="M20.5 22Q21 9 32 9t11.5 13z" fill="#6B4E31" ${sk}/><path d="M21 19.5h22v3H21z" fill="${INK}"/><ellipse cx="32" cy="22.5" rx="20" ry="3.3" fill="#6B4E31" ${sk}/>` }) },
  { name: 'DJ', bg: '#FFD9E0', art: pessoa(PELE[3], '#2B2F66', {
    frente: `<path d="M20 26Q19 15 32 15t12 11q-2-6-12-6t-12 6z" fill="${INK}" ${sk}/><path d="M17.5 30Q17 11 32 11t14.5 19" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` +
      `<rect x="14" y="25" width="7" height="12" rx="3" fill="#FF5A5F" ${sk}/><rect x="43" y="25" width="7" height="12" rx="3" fill="#FF5A5F" ${sk}/>` }) },
  { name: 'Roqueira', bg: '#CFF3E3', art: pessoa(PELE[1], '#2A2A2A', {
    tras: `<path d="M18 30Q15 12 32 12t14 18l2 22H16z" fill="#2B1B3D" ${sk}/>`,
    gola: `<path d="M24 50l-3 16M40 50l3 16" ${th}/>`, boca: 'malandra',
    frente: `<path d="M19.5 28Q20 15 32 15q11 0 12.5 12q-6-8-15-6-4 4-10 7z" fill="#2B1B3D" ${sk}/><path d="M37 16q5 2 7 9" stroke="#FF4FA0" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    extra: `<circle cx="19.5" cy="35.5" r="1.8" fill="#C0C6D8" ${ln}/>` }) },
  { name: 'Executivo', bg: '#FFE9A8', art: pessoa(PELE[0], '#2F3A66', {
    gola: `<path d="M26 49l6 10 6-10z" fill="#fff" ${ln}/><path d="M32 53l-2.2 3 2.2 9 2.2-9z" fill="#E23B4A" ${ln}/>`, boca: 'reta',
    frente: `<path d="M19.5 27Q19 14 32 14.5q12 0 12.5 12.5q-3-7-11-7.5-8 0-14 7.5z" fill="#3A2A1E" ${sk}/>` }) },
  { name: 'Barista', bg: '#FFD0B8', art: pessoa(PELE[1], '#3E8E6A', {
    gola: `<path d="M24 50v16M40 50v16" stroke="#E9DCC3" stroke-width="3"/>`,
    frente: `<path d="M19.5 33q0 14 12.5 14t12.5-14q-2 5-6 5-3-2-6.5-2T25.5 38q-4 0-6-5z" fill="#5A3A22" ${sk}/><path d="M28.5 39.5q3.5 1.5 7 0" ${th}/>` +
      `<path d="M19 24Q19 11 32 11t13 13z" fill="#E0533D" ${sk}/><rect x="18" y="21" width="28" height="5" rx="2.5" fill="#B83A28" ${sk}/>` }) },
  { name: 'Agente', bg: '#D9E0FF', art: pessoa(PELE[4], '#1E1E2A', {
    gola: `<path d="M27 49l5 8 5-8z" fill="#fff" ${ln}/><path d="M42 54l4 5" stroke="#C0C6D8" stroke-width="1.6"/>`, boca: 'reta', olho: oculosEscuros,
    frente: `<path d="M20 24Q21 15 32 15t12 9q-5-4-12-4t-12 4z" fill="${INK}" ${ln}/>` }) },
  { name: 'Cacheada', bg: '#FFD36E', art: pessoa(PELE[3], '#FFC83D', {
    tras: [[18, 20, 8], [26, 13, 8], [38, 13, 8], [46, 20, 8], [15, 31, 7], [49, 31, 7], [17, 40, 6], [47, 40, 6], [32, 11, 8]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2A1A12" ${sk}/>`).join(''),
    frente: `<path d="M20 25q4-8 12-8t12 8q-6-3-12-3t-12 3z" fill="#2A1A12"/>`,
    extra: `<circle cx="19" cy="37" r="3" fill="none" stroke="#FFC83D" stroke-width="1.8"/><circle cx="45" cy="37" r="3" fill="none" stroke="#FFC83D" stroke-width="1.8"/>` }) },
  { name: 'Surfista', bg: '#C9E8FF', art: pessoa(PELE[1], '#1FC98D', {
    gola: `<path d="M22 49q10 9 20 0" ${th}/>`, boca: 'riso',
    frente: `<path d="M19 28q-2-15 13-15 14 0 13 14l-3-5-3 4-3-6-3 5-3-5-3 5-3-4-3 5z" fill="#F2C14E" ${sk}/>` }) },
  { name: 'Professora', bg: '#FFE0C2', art: pessoa(PELE[0], '#8E7CF0', {
    tras: `<circle cx="32" cy="12" r="6.5" fill="#7A7A86" ${sk}/>`,
    gola: `<path d="M26 49l6 7 6-7" ${th}/>`, olho: oculos,
    frente: `<path d="M19.5 29Q19 16 32 16t12.5 13q-3-8-12.5-8T19.5 29z" fill="#7A7A86" ${sk}/>` }) },
  { name: 'Turista', bg: '#FFD9E8', art: pessoa(PELE[0], '#FF9F43', {
    gola: `<circle cx="20" cy="58" r="2.2" fill="#fff"/><circle cx="42" cy="56" r="2.2" fill="#fff"/><circle cx="30" cy="63" r="2.2" fill="#fff"/><path d="M22 50l14 16" stroke="#6B4E31" stroke-width="2"/>`,
    olho: oculosEscuros, boca: 'riso',
    frente: `<path d="M21 21Q21 9 32 9t11 12z" fill="#F4E3B5" ${sk}/><path d="M13 23q19-7 38 0q-19 3-38 0z" fill="#F4E3B5" ${sk}/><path d="M21.5 17.5h21" stroke="#1FC98D" stroke-width="3"/>` }) },
  { name: 'Gamer', bg: '#E3D6FF', art: pessoa(PELE[2], '#5B8CFF', {
    gola: `<path d="M20 50q12 8 24 0M28 54v7M36 54v7" ${th}/>`, boca: 'malandra',
    frente: `<path d="M19.5 25Q19 12 32 12t12.5 13z" fill="#FF5A5F" ${sk}/><path d="M19.5 23.5h25" ${th}/><path d="M44 22q6-1 8 3l-8 1z" fill="#FF5A5F" ${sk}/>` }) },
  { name: 'Cantora', bg: '#BFEFE0', art: pessoa(PELE[2], '#FF5A8A', {
    tras: `<path d="M19 28Q17 12 32 12t13 16q4 14 1 24H18q-3-10 1-24z" fill="#8C2F1E" ${sk}/>`,
    boca: 'reta', gola: `<path d="M20 52q12-4 24 0" ${th}/>`,
    frente: `<path d="M19.5 28Q20 15 32 15t12.5 13Q38 19 30 19q-6 2-10.5 9z" fill="#8C2F1E" ${sk}/><path d="M28.5 39q3.5-1.5 7 0q-3.5 3-7 0z" fill="#D7263D"/>`,
    extra: `<circle cx="19.5" cy="36.5" r="1.8" fill="#FFC83D"/><circle cx="44.5" cy="36.5" r="1.8" fill="#FFC83D"/>` }) },
  // ----- exclusivos (desbloqueados jogando; as regras estão em profile.js) -----
  { name: 'Mascarada', bg: '#C8F5D0', art: pessoa(PELE[1], '#6A4CE0', {
    tras: `<path d="M18 30Q16 13 32 13t14 17v14H18z" fill="#141428" ${sk}/>`,
    olho: `<path d="M18 26q7-4 14 1 7-5 14-1-1 8-7 8-5 0-7-3-2 3-7 3-6 0-7-8z" fill="#9B5CF6" ${sk}/>${dot(26.5, 29.5, 1.9)}${dot(37.5, 29.5, 1.9)}<path d="M46 26l6-9" stroke="#FFD23F" stroke-width="2.4" stroke-linecap="round"/>`,
    boca: 'malandra', frente: `<path d="M19.5 25Q21 15 32 15t12.5 10q-12-4-25 0z" fill="#141428"/>` }) },
  { name: 'Espiã', bg: '#DDE6FF', art: pessoa(PELE[0], '#B08850', {
    tras: `<path d="M19 30Q17 16 32 16t13 14l1 14H18z" fill="#C8463A" ${sk}/>`,
    gola: `<path d="M20 50q-2 4 2 6l10-6 10 6q4-2 2-6" fill="#B08850" ${sk}/>`, olho: oculosEscuros, boca: 'reta',
    frente: `<path d="M20 22Q20 10 32 10t12 12z" fill="#2B2F66" ${sk}/><ellipse cx="32" cy="22.5" rx="21" ry="3.6" fill="#2B2F66" ${sk}/>` }) },
  { name: 'Ninja', bg: '#FFD9D0', art: pessoa('#2B2F66', '#2B2F66', {
    olho: `<path d="M20 25h24v9H20z" fill="${PELE[2]}" ${ln}/>${dot(27, 29.5, 1.9)}${dot(37, 29.5, 1.9)}<path d="M24.5 26.5l5 1.2M39.5 26.5l-5 1.2" ${th}/>`,
    boca: 'reta', extra: `<path d="M19.5 22q12.5-4 25 0v3q-12.5-4-25 0z" fill="#FF5A5F" ${ln}/><path d="M44 22l9-3-3 8z" fill="#FF5A5F" ${ln}/>` }) },
  { name: 'Astronauta', bg: '#B9CCFF', art: `<circle cx="32" cy="30" r="19" fill="#E8EEFF" ${sk}/>` + pessoa(PELE[2], '#F4F6FF', {
    gola: `<rect x="25" y="55" width="14" height="7" rx="2" fill="#5B8CFF" ${ln}/><circle cx="29" cy="58.5" r="1.3" fill="#FF5A5F"/><circle cx="35" cy="58.5" r="1.3" fill="#FFD23F"/>`,
    frente: `<path d="M20 25q1-9 12-9t12 9q-6-3-12-3t-12 3z" fill="${INK}"/>`,
    extra: `<circle cx="32" cy="30" r="19" fill="#9FB4FF" opacity=".18"/><path d="M19 22q4-7 11-8" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>` }) },
  { name: 'Pirata', bg: '#FFE9A8', art: pessoa(PELE[1], '#F4F1E8', {
    gola: `<path d="M12 58h40M10 63h44" stroke="#E23B4A" stroke-width="2.4"/><path d="M26 49l6 7 6-7" ${th}/>`,
    olho: `${dot(37, 30, 1.9)}<ellipse cx="27" cy="30" rx="4" ry="3.4" fill="${INK}"/><path d="M19.5 25l17-6" ${th}/>`, boca: 'malandra',
    frente: `<path d="M20.5 35q2 11 11.5 11t11.5-11q-4 4-11.5 4T20.5 35z" fill="#2A1A12" ${ln}/><path d="M28 40q5 1 8.5-2" stroke="#F4F1E8" stroke-width="1.6" fill="none" stroke-linecap="round"/>` +
      `<path d="M19.5 24Q20 14 32 14t12.5 10z" fill="#E23B4A" ${sk}/><path d="M44 21l7 3-6 3z" fill="#E23B4A" ${ln}/>`,
    extra: `<circle cx="19" cy="37" r="2.6" fill="none" stroke="#FFC83D" stroke-width="1.8"/>` }) },
  { name: 'Mágico', bg: '#E3D6FF', art: pessoa(PELE[0], '#1E1E2A', {
    gola: `<path d="M26 49l6 9 6-9z" fill="#fff" ${ln}/><path d="M28 51l4 2 4-2-4 2.4z" fill="#E23B4A" ${ln}/>`, boca: 'reta',
    frente: `<path d="M24 37.5q-3 0-4-3 3 1 5 .5M40 37.5q3 0 4-3-3 1-5 .5" ${th}/><path d="M24 37q8-4 16 0q-8 1.5-16 0z" fill="#3A2A1E" ${ln}/>` +
      `<path d="M22 19V3h20v16z" fill="#1E1E2A" ${sk}/><path d="M22 14h20v4H22z" fill="#9B5CF6"/><ellipse cx="32" cy="19.5" rx="17" ry="3" fill="#1E1E2A" ${sk}/>` }) },
  { name: 'Diva', bg: '#FFE0F2', art: pessoa(PELE[2], '#FF4FA0', {
    tras: `<path d="M14 32Q8 8 32 7t18 25q3 12-2 18H16q-5-6-2-18z" fill="#F2C14E" ${sk}/>`,
    olho: `<path d="M20 26h10q0 7-5 7t-5-7zM34 26h10q0 7-5 7t-5-7z" fill="#FF4FA0" ${ln}/><path d="M30 27.5h4" ${th}/>`, boca: 'reta',
    gola: `<path d="M12 56q10-6 20-2 10-4 20 2" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    frente: `<path d="M19.5 26Q21 14 32 14t12.5 12q-8-6-14-5-6 1-11 5z" fill="#F2C14E" ${sk}/><path d="M28.5 39q3.5-1.5 7 0q-3.5 3-7 0z" fill="#D7263D"/>` }) },
  { name: 'Rei', bg: '#FFD36E', art: pessoa(PELE[1], '#B3263A', {
    gola: `<path d="M10 58q5-9 14-9l8 6 8-6q9 0 14 9" fill="#fff" ${sk}/>${dot(20, 55, 1.2)}${dot(44, 55, 1.2)}`, boca: 'malandra',
    frente: `<path d="M20 34q1 13 12 13t12-13q-4 4-12 4t-12-4z" fill="#C9C9D2" ${ln}/><path d="M28 40q5 1 8.5-2" ${th}/>` +
      `<path d="M19 20l2-12 6 6 5-9 5 9 6-6 2 12z" fill="#FFC83D" ${sk}/><circle cx="32" cy="15" r="1.9" fill="#E23B4A"/>` }) },
];

const AVATAR_BASE = 12;   // livres para todos
const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="35" r="26" fill="#FFD23F" ${sk}/>` +
  `<path d="M17 27c0-11 6-17 15-17s15 6 15 17z" fill="${INK}"/><path d="M10 28h44" ${sk}/>` +
  `<circle cx="24" cy="39" r="5.5" fill="#fff" ${sk}/><circle cx="40" cy="39" r="5.5" fill="#fff" ${sk}/>${dot(26.5, 39, 2.3)}${dot(42.5, 39, 2.3)}` +
  `<path d="M26 50q6 4 12 0" fill="none" ${sk}/></svg>`;

const ICONS = {
  crown: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="#FFD23F" stroke="#17143F" stroke-width="2" stroke-linejoin="round"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6"/></svg>',
  exit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 010 7M19.5 6a8.5 8.5 0 010 12"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
};

// SVG completo do personagem (para desenhar no cartão de compartilhar).
function avatarSvg(i) {
  const a = AVATARS[i] || AVATARS[0];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${a.bg}"/>${a.art}</svg>`;
}
