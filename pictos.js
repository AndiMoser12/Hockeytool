// Anschauungs-Piktogramme (SVG) für die Übungen – Farben passend zum App-Design
(function () {
  const M = '#5af2c8'; // Mint (Figur/Stock)
  const C = '#f7665e'; // Koralle (Puck/Ball)
  const G = '#f7c75a'; // Gold (Bewegungspfade)
  const W = 'rgba(255,255,255,0.5)'; // Neutral (Tor, Wand, Boden)

  function svg(inner) {
    return `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
  }
  const fig = (parts) => `<g stroke="${M}" stroke-width="3">${parts}</g>`;
  const puck = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="2.5" fill="${C}"/>`;
  const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="${C}"/>`;
  const path = (d) => `<path d="${d}" stroke="${G}" stroke-width="2.5" stroke-dasharray="5 4"/>`;
  const arrow = (x, y, dir) => `<path d="M${x},${y} l${dir * 7},-4 M${x},${y} l${dir * 7},4" stroke="${G}" stroke-width="2.5"/>`;
  const ground = `<line x1="10" y1="70" x2="110" y2="70" stroke="${W}" stroke-width="2"/>`;
  const cone = (x, y) => `<path d="M${x - 6},${y} L${x},${y - 11} L${x + 6},${y} Z" fill="${W}"/>`;
  const goal = `<path d="M92,66 V30 H114 V66" stroke="${W}" stroke-width="3"/><path d="M92,42 H114 M92,54 H114 M99,30 V66 M107,30 V66" stroke="${W}" stroke-width="1"/>`;

  window.PICTOS = {
    figure8: svg(
      path('M22,62 C22,52 46,52 46,62 C46,72 22,72 22,62 M46,62 C46,52 70,52 70,62 C70,72 46,72 46,62') +
      fig('<circle cx="88" cy="20" r="6"/><path d="M88,26 V46 M88,46 L80,64 M88,46 L96,64 M88,32 L74,42"/>') +
      `<line x1="76" y1="41" x2="52" y2="62" stroke="${M}" stroke-width="3"/><line x1="52" y1="62" x2="43" y2="64" stroke="${M}" stroke-width="4"/>` +
      puck(33, 62)
    ),
    dribble: svg(
      fig('<circle cx="62" cy="15" r="6"/><path d="M62,21 V42 M62,42 L52,64 M62,42 L72,64 M62,28 L47,38 M62,28 L77,38"/>') +
      `<line x1="47" y1="38" x2="38" y2="58" stroke="${M}" stroke-width="3"/><line x1="38" y1="58" x2="29" y2="61" stroke="${M}" stroke-width="4"/>` +
      puck(33, 64) + `<line x1="18" y1="72" x2="52" y2="72" stroke="${G}" stroke-width="2.5"/>` + arrow(52, 72, 1) + arrow(18, 72, -1)
    ),
    toedrag: svg(
      `<line x1="72" y1="12" x2="46" y2="54" stroke="${M}" stroke-width="3"/><path d="M46,54 q-9,5 -16,2" stroke="${M}" stroke-width="4"/>` +
      puck(34, 60) + path('M34,60 q24,12 42,2') + arrow(76, 62, 1)
    ),
    slalom: svg(
      ground + cone(35, 66) + cone(62, 58) + cone(89, 66) +
      path('M12,64 Q35,44 50,56 Q66,68 76,48 Q86,34 104,52') + arrow(104, 52, 1) + puck(14, 66)
    ),
    juggle: svg(
      `<line x1="42" y1="68" x2="76" y2="36" stroke="${M}" stroke-width="3"/><line x1="76" y1="36" x2="87" y2="33" stroke="${M}" stroke-width="4"/>` +
      ball(84, 18) + path('M72,24 q10,-8 20,0') + `<path d="M78,10 l0,-4 M88,10 l0,-4" stroke="${G}" stroke-width="2"/>`
    ),
    blueline: svg(
      `<line x1="10" y1="62" x2="110" y2="62" stroke="#2e9bff" stroke-width="4"/>` +
      puck(60, 57) +
      `<line x1="28" y1="46" x2="92" y2="46" stroke="${G}" stroke-width="2.5" stroke-dasharray="5 4"/>` + arrow(92, 46, 1) + arrow(28, 46, -1) +
      fig('<circle cx="60" cy="16" r="6"/><path d="M60,22 V36 M60,36 L52,46 M60,36 L68,46"/>')
    ),
    shot: svg(
      ground + goal +
      fig('<circle cx="30" cy="16" r="6"/><path d="M30,22 V44 M30,44 L22,66 M30,44 L40,64 M30,30 L44,40"/>') +
      `<line x1="44" y1="40" x2="60" y2="62" stroke="${M}" stroke-width="3"/><line x1="60" y1="62" x2="70" y2="63" stroke="${M}" stroke-width="4"/>` +
      puck(80, 50) + `<path d="M68,58 L76,53 M66,64 L78,58" stroke="${G}" stroke-width="2"/>`
    ),
    corners: svg(
      `<path d="M25,66 V18 H95 V66" stroke="${W}" stroke-width="3"/><path d="M25,34 H95 M25,50 H95 M48,18 V66 M72,18 V66" stroke="${W}" stroke-width="1"/>` +
      `<circle cx="33" cy="26" r="6" stroke="${C}" stroke-width="2.5"/><circle cx="87" cy="26" r="6" stroke="${C}" stroke-width="2.5"/><circle cx="33" cy="58" r="6" stroke="${C}" stroke-width="2.5"/><circle cx="87" cy="58" r="6" stroke="${C}" stroke-width="2.5"/>` +
      puck(60, 74)
    ),
    slap: svg(
      ground + goal +
      fig('<circle cx="34" cy="20" r="6"/><path d="M34,26 V46 M34,46 L26,68 M34,46 L44,66 M34,32 L46,26"/>') +
      `<line x1="46" y1="26" x2="60" y2="8" stroke="${M}" stroke-width="3"/>` +
      path('M62,10 q16,20 4,44') + arrow(66, 54, 1) + puck(72, 62)
    ),
    pass: svg(
      `<rect x="100" y="14" width="8" height="52" fill="${W}"/>` +
      `<line x1="20" y1="16" x2="34" y2="56" stroke="${M}" stroke-width="3"/><line x1="34" y1="56" x2="44" y2="58" stroke="${M}" stroke-width="4"/>` +
      puck(50, 60) + path('M56,58 L96,42') + arrow(96, 42, 1) + path('M96,52 L56,68') + arrow(60, 66, -1)
    ),
    saucer: svg(
      ground + `<line x1="48" y1="66" x2="80" y2="66" stroke="${W}" stroke-width="4"/>` +
      path('M20,66 Q60,18 102,62') + arrow(102, 62, 1) + puck(60, 34)
    ),
    squat: svg(
      ground +
      fig('<circle cx="58" cy="22" r="6"/><path d="M58,28 V44 M58,44 L46,52 L48,70 M58,44 L70,52 L68,70 M58,32 L80,32"/>')
    ),
    lunge: svg(
      ground +
      fig('<circle cx="54" cy="14" r="6"/><path d="M54,20 V44 M54,44 L72,52 L72,70 M54,44 L42,62 L30,68 M54,26 L66,34"/>')
    ),
    pushup: svg(
      ground +
      fig('<circle cx="94" cy="36" r="6"/><path d="M28,62 L88,40 M46,56 L46,70 M78,45 L78,70"/>')
    ),
    plank: svg(
      ground +
      fig('<circle cx="95" cy="40" r="6"/><path d="M28,52 L89,44 M44,50 L40,68 M40,68 L52,68 M76,46 L76,68"/>')
    ),
    wallsit: svg(
      ground + `<line x1="34" y1="8" x2="34" y2="70" stroke="${W}" stroke-width="4"/>` +
      fig('<circle cx="42" cy="20" r="6"/><path d="M40,26 L38,46 M38,46 L62,46 M62,46 L62,70 M40,32 L54,38"/>')
    ),
    jump: svg(
      ground +
      path('M25,58 Q60,20 95,58') + arrow(95, 58, 1) +
      `<path d="M20,66 l6,-6 M26,66 l-6,-6" stroke="${M}" stroke-width="3"/><path d="M94,66 l6,-6 M100,66 l-6,-6" stroke="${M}" stroke-width="3"/>` +
      fig('<circle cx="60" cy="22" r="5"/><path d="M60,27 V38 M60,38 L52,48 M60,38 L68,48 M60,30 L48,26 M60,30 L72,26"/>')
    ),
    shuffle: svg(
      ground +
      fig('<circle cx="60" cy="20" r="6"/><path d="M60,26 V40 M60,40 L44,50 L44,66 M60,40 L76,50 L76,66 M60,30 L44,36 M60,30 L76,36"/>') +
      `<line x1="16" y1="76" x2="44" y2="76" stroke="${G}" stroke-width="2.5"/>` + arrow(16, 76, -1) +
      `<line x1="76" y1="76" x2="104" y2="76" stroke="${G}" stroke-width="2.5"/>` + arrow(104, 76, 1)
    ),
    stretch: svg(
      ground +
      fig('<circle cx="50" cy="16" r="6"/><path d="M50,22 V42 M50,42 L68,50 L68,68 M50,42 L36,60 L24,66 M50,26 L60,10"/>') +
      path('M62,8 q10,6 6,16')
    ),
    rotation: svg(
      fig('<circle cx="60" cy="14" r="6"/><path d="M60,20 V48 M60,48 L50,68 M60,48 L70,68"/>') +
      `<line x1="30" y1="27" x2="90" y2="27" stroke="${G}" stroke-width="3.5"/>` +
      path('M38,40 q22,14 44,0') + arrow(82, 40, 1) + path('M82,52 q-22,14 -44,0') + arrow(38, 52, -1)
    ),
    catcow: svg(
      ground +
      fig('<circle cx="92" cy="42" r="6"/><path d="M36,48 Q62,28 86,44 M40,48 V70 M80,46 V70"/>') +
      path('M42,58 Q62,70 80,56')
    ),
    mental: svg(
      `<circle cx="55" cy="42" r="21" stroke="${M}" stroke-width="3"/>` +
      `<path d="M47,42 q4,4 8,0" stroke="${M}" stroke-width="2.5"/><path d="M46,34 l7,2 M64,36 l-7,0" stroke="${M}" stroke-width="2.5"/>` +
      `<path d="M88,20 l0,10 M83,25 l10,0" stroke="${G}" stroke-width="2.5"/><path d="M97,44 l0,7 M93.5,47.5 l7,0" stroke="${G}" stroke-width="2"/><circle cx="86" cy="60" r="2.5" fill="${G}"/>`
    ),
    run: svg(
      ground +
      fig('<circle cx="62" cy="14" r="6"/><path d="M62,20 L56,40 M56,40 L74,50 L78,68 M56,40 L44,54 L34,52 M60,26 L74,32 M60,28 L46,34"/>') +
      `<path d="M22,26 h14 M18,34 h12 M24,42 h10" stroke="${G}" stroke-width="2"/>`
    ),
    hill: svg(
      `<path d="M10,70 L84,26 L110,26" stroke="${W}" stroke-width="3"/>` +
      fig('<circle cx="52" cy="26" r="5"/><path d="M52,31 L48,44 M48,44 L60,50 L64,60 M48,44 L38,52 M50,35 L60,38"/>') +
      path('M24,60 L64,36') + arrow(64, 36, 1)
    ),
    skate: svg(
      ground +
      fig('<circle cx="58" cy="16" r="6"/><path d="M58,22 L50,40 M50,40 L64,48 L66,62 M50,40 L36,50 L26,46 M56,28 L70,34"/>') +
      `<line x1="60" y1="66" x2="76" y2="66" stroke="${M}" stroke-width="3"/>` +
      `<circle cx="63" cy="68" r="2.5" fill="${C}"/><circle cx="68.5" cy="68" r="2.5" fill="${C}"/><circle cx="74" cy="68" r="2.5" fill="${C}"/>` +
      `<path d="M14,58 h16 M10,64 h12" stroke="${G}" stroke-width="2"/>`
    ),
    circuit: svg(
      `<path d="M60,14 a28,28 0 1,1 -0.1,0" stroke="${G}" stroke-width="2.5" stroke-dasharray="6 5"/>` +
      `<path d="M60,14 l-6,-6 M60,14 l-6,6" stroke="${G}" stroke-width="2.5"/>` +
      fig('<circle cx="58" cy="32" r="5"/><path d="M58,37 V47 M58,47 L49,53 L51,64 M58,47 L67,53 L65,64 M58,40 L72,40"/>')
    ),
    game: svg(
      ground + goal + cone(30, 66) + cone(52, 56) +
      path('M14,62 Q30,44 44,58 Q56,68 70,52 L86,50') + arrow(86, 50, 1) + puck(16, 64) +
      `<path d="M62,18 l2,5 5,0 -4,3 2,5 -5,-3 -5,3 2,-5 -4,-3 5,0 z" fill="${G}"/>`
    )
  };

  // Zuordnung Übungs-ID → Piktogramm (Sommer-Varianten ohne _pN-Suffix)
  window.EX_PICTO = {
    sh1: 'figure8', sh2: 'dribble', sh3: 'toedrag', sh4: 'slalom', sh5: 'dribble',
    sh6: 'dribble', sh7: 'juggle', sh8: 'toedrag', sh9: 'blueline',
    sc1: 'shot', sc2: 'shot', sc3: 'shot', sc4: 'corners', sc5: 'shot',
    sc6: 'shot', sc7: 'shot', sc8: 'slalom', sc9: 'slap', sc10: 'shot',
    pa1: 'pass', pa2: 'pass', pa3: 'pass', pa4: 'saucer', pa5: 'pass',
    kr1: 'squat', kr2: 'lunge', kr3: 'pushup', kr4: 'plank', kr5: 'jump',
    kr6: 'wallsit', kr7: 'squat', kr8: 'jump', kr9: 'shuffle',
    bw1: 'stretch', bw2: 'stretch', bw3: 'rotation', bw4: 'stretch', bw5: 'rotation',
    bw6: 'catcow', bw7: 'squat', bw8: 'stretch',
    me1: 'mental', me2: 'mental', me3: 'mental', me4: 'mental',
    so_wu1: 'run', so_sprint: 'hill', so_jump: 'jump', so_core: 'plank', so_cool1: 'stretch',
    so_stick: 'dribble', so_shot: 'corners', so_combo: 'shot', so_zielspiel: 'corners',
    so_roll: 'skate', so_skate: 'skate', so_ausdauer: 'skate', so_stickroll: 'skate',
    so_wu4: 'run', so_zirkel: 'circuit', so_huegel: 'hill', so_spielformen: 'game'
  };

  const CAT_PICTO = {
    stickhandling: 'dribble', schiessen: 'shot', passen: 'pass',
    kraft: 'circuit', beweglichkeit: 'stretch', mental: 'mental', sommer: 'run'
  };

  window.pictoFor = function (exId) {
    const base = String(exId).replace(/_p\d$/, '');
    let catKey = null;
    try { catKey = ALL_EXERCISES[exId] && CAT_PICTO[ALL_EXERCISES[exId].category]; } catch { /* app.js noch nicht geladen */ }
    const key = window.EX_PICTO[base] || catKey || 'dribble';
    return window.PICTOS[key] || '';
  };
})();
