/* ============ Sweet Bottons — dados da loja ============ */
/* Troque o número abaixo pelo WhatsApp real da loja (formato: 55 + DDD + número, só dígitos). */
window.SB = (() => {
  'use strict';

  const WHATSAPP = '5511999999999';
  const INK = '#34162E';

  const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const waLink = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  /* ---------- Rostinho reutilizável para as ilustrações ---------- */
  const face = ({
    cx = 60, eyeY = 64, gap = 13, eyeR = 4.2, mouth = 'smile', mouthY = 72,
    blushY = 76, blushGap = 21, blushColor = '#FF7FAE', blushRx = 6, blushRy = 3.2, eyeColor = INK,
  } = {}) => {
    const eye = x => `<circle cx="${x}" cy="${eyeY}" r="${eyeR}" fill="${eyeColor}"/><circle cx="${(x - eyeR * 0.32).toFixed(1)}" cy="${(eyeY - eyeR * 0.34).toFixed(1)}" r="${(eyeR * 0.34).toFixed(1)}" fill="#fff"/>`;
    let m = '';
    if (mouth === 'smile') m = `<path d="M${cx - 5} ${mouthY} q5 6.5 10 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
    if (mouth === 'cat') m = `<path d="M${cx - 6.5} ${mouthY} q3.25 4 6.5 0 q3.25 4 6.5 0" fill="none" stroke="${INK}" stroke-width="2.9" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (mouth === 'open') m = `<path d="M${cx - 5.5} ${mouthY - 1} q5.5 9 11 0 z" fill="#7E2D4B" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M${cx - 2.5} ${mouthY + 3.4} q2.5 2.6 5 0" fill="none" stroke="#FF8FB8" stroke-width="2" stroke-linecap="round"/>`;
    return `${eye(cx - gap)}${eye(cx + gap)}<ellipse cx="${cx - blushGap}" cy="${blushY}" rx="${blushRx}" ry="${blushRy}" fill="${blushColor}" opacity=".78"/><ellipse cx="${cx + blushGap}" cy="${blushY}" rx="${blushRx}" ry="${blushRy}" fill="${blushColor}" opacity=".78"/>${m}`;
  };

  const art = inner => `<svg class="pin__art" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${inner}</svg>`;
  const line = `fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round"`;

  /* ---------- Ilustrações originais dos bottons ---------- */
  const PIN_ART = {
    gatinho: art(`
      <path d="M32 50 L28 23 Q28 17 34 20 L55 32 Z" fill="#FFF4E6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M88 50 L92 23 Q92 17 86 20 L65 32 Z" fill="#FFF4E6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M35 42 L33 28 L47 35 Z" fill="#FFB3CF"/>
      <path d="M85 42 L87 28 L73 35 Z" fill="#FFB3CF"/>
      <path d="M60 30 C85 30 99 46 99 65 C99 86 82 99 60 99 C38 99 21 86 21 65 C21 46 35 30 60 30 Z" fill="#FFF4E6" stroke="${INK}" stroke-width="4"/>
      <path d="M50 35 q4 6 8 1 M65 36 q4 5 7 -1" ${line} stroke="#F0AE78" stroke-width="3"/>
      <path d="M25 68 l-10 -3 M25 75 l-10 4 M95 68 l10 -3 M95 75 l10 4" ${line} stroke-width="2.6"/>
      ${face({ eyeY: 66, gap: 14, mouth: 'cat', mouthY: 72, blushY: 78, blushGap: 22 })}
      <g transform="translate(88 29) rotate(12)">
        <path d="M0 0 C-12 -11 -20 -2 -14 7 C-10 12 -4 9 0 3 Z" fill="#FF6FA3" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M0 0 C12 -11 20 -2 14 7 C10 12 4 9 0 3 Z" fill="#FF6FA3" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="0" cy="2.5" r="4.4" fill="#FFD35A" stroke="${INK}" stroke-width="3"/>
      </g>`),

    ursinho: art(`
      <circle cx="34" cy="37" r="16" fill="#D99A62" stroke="${INK}" stroke-width="4"/>
      <circle cx="86" cy="37" r="16" fill="#D99A62" stroke="${INK}" stroke-width="4"/>
      <circle cx="34" cy="37" r="7" fill="#F6C692"/>
      <circle cx="86" cy="37" r="7" fill="#F6C692"/>
      <circle cx="60" cy="65" r="37" fill="#D99A62" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="60" cy="78" rx="20" ry="15" fill="#FBE3C6" stroke="${INK}" stroke-width="3"/>
      <path d="M53.5 72 q6.5 -5 13 0 q-2 6.5 -6.5 6.5 q-4.5 0 -6.5 -6.5 z" fill="${INK}"/>
      <path d="M60 78.5 v4 M60 82.5 q-4 4 -7 0 M60 82.5 q4 4 7 0" ${line} stroke-width="2.8"/>
      <circle cx="45" cy="61" r="4.4" fill="${INK}"/><circle cx="43.5" cy="59.5" r="1.5" fill="#fff"/>
      <circle cx="75" cy="61" r="4.4" fill="${INK}"/><circle cx="73.5" cy="59.5" r="1.5" fill="#fff"/>
      <ellipse cx="32" cy="73" rx="6.5" ry="3.5" fill="#FF8FB8" opacity=".8"/>
      <ellipse cx="88" cy="73" rx="6.5" ry="3.5" fill="#FF8FB8" opacity=".8"/>`),

    coelhinho: art(`
      <g transform="rotate(-9 44 33)"><ellipse cx="44" cy="33" rx="11" ry="25" fill="#FFF8F3" stroke="${INK}" stroke-width="4"/><ellipse cx="44" cy="35" rx="4.5" ry="15" fill="#FFC2D8"/></g>
      <g transform="rotate(9 76 33)"><ellipse cx="76" cy="33" rx="11" ry="25" fill="#FFF8F3" stroke="${INK}" stroke-width="4"/><ellipse cx="76" cy="35" rx="4.5" ry="15" fill="#FFC2D8"/></g>
      <ellipse cx="60" cy="75" rx="35" ry="30" fill="#FFF8F3" stroke="${INK}" stroke-width="4"/>
      <circle cx="48" cy="72" r="4.4" fill="${INK}"/><circle cx="46.5" cy="70.5" r="1.5" fill="#fff"/>
      <circle cx="72" cy="72" r="4.4" fill="${INK}"/><circle cx="70.5" cy="70.5" r="1.5" fill="#fff"/>
      <path d="M55.5 78 h9 l-4.5 5.5 z" fill="#FF7FAE" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M60 83.5 v3 M60 86.5 q-4 4.5 -7.5 0.5 M60 86.5 q4 4.5 7.5 0.5" ${line} stroke-width="2.7"/>
      <ellipse cx="34" cy="82" rx="6.5" ry="3.5" fill="#FF8FB8" opacity=".75"/>
      <ellipse cx="86" cy="82" rx="6.5" ry="3.5" fill="#FF8FB8" opacity=".75"/>`),

    morango: art(`
      <path d="M60 29 C82 29 94 45 92 62 C90 82 72 99 60 105 C48 99 30 82 28 62 C26 45 38 29 60 29 Z" fill="#FF5F8F" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <g fill="#FFE28A" stroke="${INK}" stroke-width="1.6">
        <ellipse cx="38" cy="52" rx="2.2" ry="3.2" transform="rotate(-18 38 52)"/>
        <ellipse cx="82" cy="52" rx="2.2" ry="3.2" transform="rotate(18 82 52)"/>
        <ellipse cx="32" cy="72" rx="2.2" ry="3.2" transform="rotate(-25 32 72)"/>
        <ellipse cx="88" cy="72" rx="2.2" ry="3.2" transform="rotate(25 88 72)"/>
        <ellipse cx="46" cy="90" rx="2.2" ry="3.2" transform="rotate(20 46 90)"/>
        <ellipse cx="74" cy="90" rx="2.2" ry="3.2" transform="rotate(-20 74 90)"/>
        <ellipse cx="60" cy="97" rx="2.2" ry="3.2"/>
      </g>
      <path d="M60 31 L48 16 L46 28 L31 22 L40 35 L26 37 L47 42 L60 35 L73 42 L94 37 L80 35 L89 22 L74 28 L72 16 Z" fill="#7DD3A0" stroke="${INK}" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M60 26 v10" ${line} stroke-width="3.4" stroke="#4E9F75"/>
      ${face({ eyeY: 62, gap: 14, mouth: 'smile', mouthY: 68, blushY: 73, blushGap: 22, blushColor: '#FFD0E0' })}`),

    melancia: art(`
      <path d="M10 47 A50 50 0 0 0 110 47 Z" fill="#6FD39A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M20 52 A40 40 0 0 0 100 52 Z" fill="#E9F9DD" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M25 56 A35 35 0 0 0 95 56 Z" fill="#FF6B8E" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <g fill="${INK}">
        <ellipse cx="38" cy="63" rx="2" ry="3" transform="rotate(-22 38 63)"/>
        <ellipse cx="82" cy="63" rx="2" ry="3" transform="rotate(22 82 63)"/>
        <ellipse cx="32" cy="76" rx="2" ry="3" transform="rotate(-32 32 76)"/>
        <ellipse cx="88" cy="76" rx="2" ry="3" transform="rotate(32 88 76)"/>
        <ellipse cx="45" cy="85" rx="2" ry="3" transform="rotate(20 45 85)"/>
        <ellipse cx="75" cy="85" rx="2" ry="3" transform="rotate(-20 75 85)"/>
      </g>
      ${face({ eyeY: 70, gap: 12, eyeR: 3.8, mouth: 'smile', mouthY: 75, blushY: 79, blushGap: 19, blushRx: 5, blushRy: 2.8, blushColor: '#FFD0E0' })}
      <path d="M26 32 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#FFE28A" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>
      <path d="M92 24 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5 z" fill="#FFE28A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`),

    donut: art(`
      <circle cx="60" cy="61" r="42" fill="#F4C28F" stroke="${INK}" stroke-width="4"/>
      <circle cx="60" cy="59" r="36" fill="#FF8FB8" stroke="${INK}" stroke-width="3.4"/>
      <path d="M27 66 q4 12 16 10 q6 10 17 8 q7 9 17 2 q10 5 16 -6 q9 -2 12 -14 q-6 8 -14 5 q-4 7 -12 3 q-5 6 -12 1 q-6 6 -13 0 q-8 5 -14 -3 q-8 2 -13 -6 z" fill="#FF8FB8"/>
      <g stroke-width="3.2" stroke-linecap="round" fill="none">
        <path d="M44 34 l5 -5" stroke="#FFE28A"/><path d="M70 31 l5 4" stroke="#8FE0C2"/><path d="M88 44 l6 1" stroke="#FFE28A"/>
        <path d="M32 46 l5 4" stroke="#B9A6FF"/><path d="M34 80 l5 -2" stroke="#FFE28A"/><path d="M88 74 l5 -4" stroke="#B9A6FF"/>
      </g>
      <circle cx="60" cy="66" r="14" fill="#FFE7A8" stroke="${INK}" stroke-width="4"/>
      <circle cx="46" cy="54" r="4.2" fill="${INK}"/><circle cx="44.5" cy="52.5" r="1.5" fill="#fff"/>
      <circle cx="74" cy="54" r="4.2" fill="${INK}"/><circle cx="72.5" cy="52.5" r="1.5" fill="#fff"/>
      <ellipse cx="35" cy="63" rx="5.5" ry="3" fill="#FFD0E0" opacity=".9"/>
      <ellipse cx="85" cy="63" rx="5.5" ry="3" fill="#FFD0E0" opacity=".9"/>`),

    margarida: art(`
      <g fill="#FFFDF8" stroke="${INK}" stroke-width="3.4">
        ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<ellipse cx="60" cy="25" rx="11" ry="18" transform="rotate(${a} 60 60)"/>`).join('')}
      </g>
      <circle cx="60" cy="60" r="22" fill="#FFD35A" stroke="${INK}" stroke-width="4"/>
      ${face({ eyeY: 58, gap: 9, eyeR: 3.1, mouth: 'smile', mouthY: 63, blushY: 67, blushGap: 14, blushRx: 4.2, blushRy: 2.3, blushColor: '#FF8FB8' })}`),

    tulipa: art(`
      <path d="M60 82 q-2 12 0 28" ${line} stroke="#4FA878" stroke-width="6"/>
      <path d="M58 101 q-23 -2 -28 -20 q22 2 28 20 z" fill="#7DD3A0" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M62 94 q23 -3 29 -21 q-22 2 -29 21 z" fill="#7DD3A0" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M32 46 Q30 26 46 31 Q52 17 60 27 Q68 17 74 31 Q90 26 88 46 Q88 78 60 87 Q32 78 32 46 Z" fill="#FF8FB8" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 30 Q46 50 50 82 M70 30 Q74 50 70 82" ${line} stroke-width="2.4" stroke="#D95F8F" opacity=".7"/>
      ${face({ eyeY: 57, gap: 12, mouth: 'smile', mouthY: 64, blushY: 68, blushGap: 19, blushColor: '#FFD0E0' })}`),

    girassol: art(`
      <g fill="#FFD35A" stroke="${INK}" stroke-width="3.2">
        ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => `<ellipse cx="60" cy="24" rx="8.5" ry="16" transform="rotate(${a} 60 60)"/>`).join('')}
      </g>
      <circle cx="60" cy="60" r="24" fill="#E39A56" stroke="${INK}" stroke-width="4"/>
      <g fill="#B9703F">
        <circle cx="60" cy="40" r="1.8"/><circle cx="70" cy="43" r="1.8"/><circle cx="50" cy="43" r="1.8"/>
        <circle cx="78" cy="50" r="1.8"/><circle cx="42" cy="50" r="1.8"/><circle cx="60" cy="78" r="1.8"/>
        <circle cx="74" cy="74" r="1.8"/><circle cx="46" cy="74" r="1.8"/>
      </g>
      ${face({ eyeY: 58, gap: 9.5, eyeR: 3.3, mouth: 'smile', mouthY: 64, blushY: 67, blushGap: 14.5, blushRx: 4.4, blushRy: 2.3, blushColor: '#FF9CC2' })}`),

    planeta: art(`
      <g transform="rotate(-18 60 62)">
        <ellipse cx="60" cy="62" rx="48" ry="14" fill="none" stroke="${INK}" stroke-width="11"/>
        <ellipse cx="60" cy="62" rx="48" ry="14" fill="none" stroke="#FFD35A" stroke-width="5.5"/>
      </g>
      <circle cx="60" cy="60" r="34" fill="#8D7BFF" stroke="${INK}" stroke-width="4"/>
      <path d="M29 51 q31 -12 62 0 q-4 5 -10 1 q-21 -6 -42 0 q-6 4 -10 -1z" fill="#B9ACFF"/>
      <path d="M31 72 q29 10 58 0 q-5 6 -13 4 q-16 4 -32 0 q-8 2 -13 -4z" fill="#6C58E0"/>
      <g transform="rotate(-18 60 62)">
        <path d="M12 62 A48 14 0 0 0 108 62" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
        <path d="M12 62 A48 14 0 0 0 108 62" fill="none" stroke="#FFD35A" stroke-width="5.5" stroke-linecap="round"/>
      </g>
      <path d="M24 26 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5 z" fill="#FFFDF8" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M95 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#FFE28A" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      ${face({ eyeY: 57, gap: 12, eyeR: 3.9, mouth: 'smile', mouthY: 63, blushY: 67, blushGap: 19, blushRx: 5, blushRy: 2.7, blushColor: '#FFB3D1' })}`),

    nuvem: art(`
      <path d="M32 89 C16 89 10 73 22 63 C18 47 34 37 47 45 C54 27 82 27 88 47 C102 45 112 61 102 73 C108 87 94 93 82 89 Z" fill="#FFFDFB" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 82 q28 7 56 0" ${line} stroke="#CFE8FF" stroke-width="4"/>
      ${face({ eyeY: 64, gap: 14, mouth: 'smile', mouthY: 71, blushY: 75, blushGap: 22, blushColor: '#FF9CC2' })}
      <path d="M24 26 l2.5 6.5 6.5 2.5 -6.5 2.5 -2.5 6.5 -2.5 -6.5 -6.5 -2.5 6.5 -2.5 z" fill="#FFE28A" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M94 20 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#FFFDF8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`),

    estrelinha: art(`
      <path d="M60 15 L73.5 41.5 L102 46.5 L81.5 67.5 L85.5 96 L60 83 L34.5 96 L38.5 67.5 L18 46.5 L46.5 41.5 Z" fill="#FFD35A" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M38 40 q9 -12 22 -14" ${line} stroke="#FFF3C4" stroke-width="4"/>
      ${face({ eyeY: 57, gap: 11, eyeR: 3.8, mouth: 'smile', mouthY: 64, blushY: 68, blushGap: 17, blushRx: 5, blushRy: 2.7, blushColor: '#FF8FB8' })}
      <path d="M99 26 l2.2 5.5 5.5 2.2 -5.5 2.2 -2.2 5.5 -2.2 -5.5 -5.5 -2.2 5.5 -2.2 z" fill="#FFFDF8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M21 84 l1.8 4.5 4.5 1.8 -4.5 1.8 -1.8 4.5 -1.8 -4.5 -4.5 -1.8 4.5 -1.8 z" fill="#FF8FB8" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`),
  };

  /* ---------- Catálogo ---------- */
  const PRODUCTS = [
    { id: 'gatinho', name: 'Gatinho de laço', tone: 'rose', cats: ['animais'], catLabel: 'Bichinhos', price: 4, tag: 'Mais pedido', hot: true, blurb: 'O xodó da casa, com lacinho e bigodinho.' },
    { id: 'morango', name: 'Morango feliz', tone: 'cream', cats: ['doces'], catLabel: 'Doces', price: 4, blurb: 'Docinho, esperto e cheio de sementinhas.' },
    { id: 'planeta', name: 'Planetinha', tone: 'sky', cats: ['espaco'], catLabel: 'Universo', price: 4, tag: 'Novo', blurb: 'Um mundinho inteiro de fofura pra levar.' },
    { id: 'margarida', name: 'Margarida', tone: 'sky', cats: ['flores'], catLabel: 'Flores', price: 4, blurb: 'Clássica, alegre e cheia de pétalas.' },
    { id: 'ursinho', name: 'Ursinho mel', tone: 'butter', cats: ['animais'], catLabel: 'Bichinhos', price: 4, blurb: 'Fofura em tons de caramelo.' },
    { id: 'coelhinho', name: 'Coelhinho', tone: 'lilac', cats: ['animais'], catLabel: 'Bichinhos', price: 4, tag: 'Fofo', blurb: 'Orelhas compridas e bochechas rosadas.' },
    { id: 'nuvem', name: 'Nuvem doce', tone: 'rose', cats: ['espaco'], catLabel: 'Universo', price: 4, blurb: 'Macizinha até no nome.' },
    { id: 'melancia', name: 'Melancia', tone: 'mint', cats: ['doces'], catLabel: 'Doces', price: 4, blurb: 'Uma fatia de verão o ano inteiro.' },
    { id: 'donut', name: 'Donut confete', tone: 'butter', cats: ['doces'], catLabel: 'Doces', price: 4, tag: 'Novo', blurb: 'Cobertura rosa e granulado pra todo lado.' },
    { id: 'tulipa', name: 'Tulipa', tone: 'rose', cats: ['flores'], catLabel: 'Flores', price: 4, blurb: 'Uma florzinha doce pra animar o dia.' },
    { id: 'girassol', name: 'Girassol', tone: 'mint', cats: ['flores'], catLabel: 'Flores', price: 4, blurb: 'Sol em forma de botton.' },
    { id: 'estrelinha', name: 'Estrelinha', tone: 'lilac', cats: ['espaco'], catLabel: 'Universo', price: 4, tag: 'Novo', blurb: 'Pra brilhar na mochila ou na jaqueta.' },
  ];

  const CATEGORIES = [
    { id: 'todos', label: 'Todos' },
    { id: 'animais', label: 'Bichinhos' },
    { id: 'doces', label: 'Doces' },
    { id: 'flores', label: 'Flores' },
    { id: 'espaco', label: 'Universo' },
  ];

  /* ---------- Cenas do lookbook ---------- */
  const SCENES = {
    mochila: {
      label: 'Mochila', title: 'Mochila', caption: 'Volta às aulas com personalidade.',
      tip: 'Coloque 3 ou 4 bottons em pares ou em diagonal no bolso da frente. Além de ficar lindo, ajuda a identificar a mochila na escola.',
      tags: ['Escola', 'Viagem', 'Dia a dia'],
      pins: [
        { id: 'gatinho', x: 37, y: 40, s: 25, r: -9 },
        { id: 'morango', x: 63, y: 39, s: 21, r: 8 },
        { id: 'estrelinha', x: 50, y: 67, s: 18, r: -4 },
      ],
      svg: `
        <rect x="72" y="20" width="56" height="38" rx="19" fill="none" stroke="${INK}" stroke-width="5"/>
        <path d="M42 64 Q42 42 68 42 H132 Q158 42 158 64 L170 162 Q172 184 150 184 H50 Q28 184 30 162 Z" fill="#B49CFA" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M42 68 Q42 48 68 48 H132 Q158 48 158 68 L160 88 H40 Z" fill="#9D82EF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <rect x="58" y="106" width="84" height="62" rx="20" fill="#E7DEFF" stroke="${INK}" stroke-width="4"/>
        <path d="M60 126 H140" ${line} stroke-width="3.5" stroke="#C3B0FF"/>
        <rect x="92" y="119" width="16" height="14" rx="5" fill="#FFD35A" stroke="${INK}" stroke-width="3"/>
        <path d="M34 112 q-8 26 2 48 M166 112 q8 26 -2 48" ${line} stroke-width="4" stroke="#8B6FE6"/>
        <path d="M28 26 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#fff" opacity=".8"/>
        <path d="M174 38 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 z" fill="#FFE28A" opacity=".9"/>`,
    },
    jaqueta: {
      label: 'Jaqueta', title: 'Jaqueta jeans', caption: 'Personalidade no peito, sem costurar nada.',
      tip: 'Bottons ficam incríveis em jaquetas, coletes e casacos. Prefira tecidos mais firmes e prenda o alfinete por dentro, na dobra do forro.',
      tags: ['Look', 'Festa', 'Role'],
      pins: [
        { id: 'planeta', x: 36, y: 51, s: 19, r: -7 },
        { id: 'nuvem', x: 65, y: 46, s: 17, r: 7 },
        { id: 'margarida', x: 61, y: 66, s: 15, r: -4 },
      ],
      svg: `
        <path d="M70 34 L100 53 L130 34 L160 44 L177 88 L154 98 L146 79 L151 176 Q100 188 49 176 L54 79 L46 98 L23 88 L40 44 Z" fill="#8FBEFF" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M70 34 L100 53 L87 77 L65 57 Z" fill="#BEDBFF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M130 34 L100 53 L113 77 L135 57 Z" fill="#BEDBFF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M100 53 V178" ${line} stroke-width="4"/>
        <circle cx="100" cy="90" r="4.5" fill="#FFD35A" stroke="${INK}" stroke-width="3"/>
        <circle cx="100" cy="118" r="4.5" fill="#FFD35A" stroke="${INK}" stroke-width="3"/>
        <circle cx="100" cy="146" r="4.5" fill="#FFD35A" stroke="${INK}" stroke-width="3"/>
        <rect x="62" y="124" width="24" height="22" rx="4" fill="#A9CEFF" stroke="${INK}" stroke-width="3.5"/>
        <rect x="114" y="124" width="24" height="22" rx="4" fill="#A9CEFF" stroke="${INK}" stroke-width="3.5"/>
        <path d="M50 169 Q100 179 150 169" ${line} stroke-width="4"/>
        <path d="M170 66 q10 10 5 24 M30 66 q-10 10 -5 24" ${line} stroke-width="3.5" stroke="#6FA3E6"/>
        <path d="M26 26 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#fff" opacity=".85"/>
        <path d="M176 30 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 z" fill="#FFE28A"/>`,
    },
    bolsa: {
      label: 'Bolsa', title: 'Bolsa de ombro', caption: 'Um mimo extra pra sua bolsa favorita.',
      tip: 'Em bolsas e nécessaires, use bottons maiores como ponto focal e complete com dois menores. Fica equilibrado e super fofo.',
      tags: ['Trabalho', 'Passeio', 'Presente'],
      pins: [
        { id: 'tulipa', x: 38, y: 49, s: 19, r: -8 },
        { id: 'morango', x: 63, y: 45, s: 17, r: 7 },
        { id: 'girassol', x: 49, y: 69, s: 20, r: 4 },
      ],
      svg: `
        <path d="M72 62 Q72 24 100 24 Q128 24 128 62" ${line} stroke-width="6"/>
        <path d="M48 58 H152 L166 172 Q168 186 154 186 H46 Q32 186 34 172 Z" fill="#FFF3DA" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M54 68 H146" ${line} stroke-width="3" stroke="#DDBE8C" stroke-dasharray="2 8"/>
        <path d="M44 168 H156" ${line} stroke-width="3" stroke="#DDBE8C" stroke-dasharray="2 8"/>
        <path d="M56 58 v-8 M144 58 v-8" ${line} stroke-width="4.5" stroke="#DDBE8C"/>
        <path d="M26 28 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#fff" opacity=".85"/>
        <path d="M174 112 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 z" fill="#FF8FB8"/>`,
    },
    presente: {
      label: 'Presente', title: 'Presente pronto', caption: 'Embalagem fofa + botton = presente inesquecível.',
      tip: 'Dê o botton já preso em um cartãozinho ou na fita do presente. Quem recebe pode usar no mesmo dia — e lembra de você sempre.',
      tags: ['Aniversário', 'Lembrancinha', 'Surpresa'],
      pins: [
        { id: 'coelhinho', x: 35, y: 59, s: 17, r: -8 },
        { id: 'donut', x: 66, y: 58, s: 17, r: 8 },
        { id: 'estrelinha', x: 50, y: 73, s: 13, r: -4 },
      ],
      svg: `
        <rect x="44" y="84" width="112" height="92" rx="14" fill="#CDB9FF" stroke="${INK}" stroke-width="5"/>
        <rect x="36" y="64" width="128" height="30" rx="10" fill="#B098FB" stroke="${INK}" stroke-width="5"/>
        <rect x="92" y="66" width="16" height="110" fill="#FFD35A" stroke="${INK}" stroke-width="4"/>
        <path d="M100 64 C76 64 56 54 62 40 C68 29 88 38 100 58 C112 38 132 29 138 40 C144 54 124 64 100 64 Z" fill="#FFD35A" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M70 44 q10 4 18 18 M130 44 q-10 4 -18 18" ${line} stroke-width="3" stroke="#E0A92C"/>
        <path d="M30 30 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 z" fill="#fff" opacity=".9"/>
        <path d="M172 40 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 z" fill="#fff" opacity=".9"/>
        <path d="M24 114 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4 z" fill="#FF8FB8"/>`,
    },
  };

  /* ---------- Helpers de marcação ---------- */
  const getProduct = id => PRODUCTS.find(p => p.id === id);

  const pinInner = id => {
    const p = getProduct(id);
    const svg = PIN_ART[id];
    if (!svg) return '';
    return `<span class="pin__inner" ${p ? `style="--pin-art:${toneColor(p.tone)}"` : ''}>${svg}</span>`;
  };

  const toneColor = tone => ({
    rose: '#FFD3E2', butter: '#FFEAB5', lilac: '#E4D9FF', mint: '#D4F5E6', sky: '#D9EEFF', cream: '#FFF1D6',
  }[tone] || '#FFD3E2');

  return { WHATSAPP, INK, brl, waLink, PIN_ART, PRODUCTS, CATEGORIES, SCENES, getProduct, pinInner, toneColor };
})();
