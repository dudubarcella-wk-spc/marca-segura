/* ============================================================
   MARCA SEGURA — util.js
   Helpers de UI compartilhados por views.js e app.js
   ============================================================ */
window.MS = (function () {
  'use strict';

  /* ---------- texto ---------- */
  const esc = (s) =>
    String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));

  const num = (n) => new Intl.NumberFormat('pt-BR').format(n);

  /* ---------- ícones (stroke 1.8 / 24x24) ---------- */
  const ICO = {
    home: '<path d="M3 10.4 12 3l9 7.4"/><path d="M5.2 9.6V21h13.6V9.6"/><path d="M9.6 21v-6h4.8v6"/>',
    camera: '<path d="M4 8h3.2l1.5-2.2h6.6L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>',
    search: '<circle cx="11" cy="11" r="6.4"/><path d="m15.7 15.7 4.6 4.6"/>',
    shield: '<path d="M12 3 5 5.9v5.7c0 4.2 2.9 7.7 7 9.4 4.1-1.7 7-5.2 7-9.4V5.9z"/>',
    'shield-check': '<path d="M12 3 5 5.9v5.7c0 4.2 2.9 7.7 7 9.4 4.1-1.7 7-5.2 7-9.4V5.9z"/><path d="m9 11.6 2.1 2.1 4.2-4.4"/>',
    map: '<path d="M9 3.8 3 6.3v13.9L9 17.7l6 2.5 6-2.5V3.8l-6 2.5z"/><path d="M9 3.8v13.9M15 6.3v13.9"/>',
    list: '<path d="M8.5 6h11.5M8.5 12h11.5M8.5 18h11.5"/><circle cx="4.6" cy="6" r="1.1"/><circle cx="4.6" cy="12" r="1.1"/><circle cx="4.6" cy="18" r="1.1"/>',
    bell: '<path d="M6.2 9.4a5.8 5.8 0 0 1 11.6 0c0 4.8 1.9 5.9 1.9 5.9H4.3s1.9-1.1 1.9-5.9"/><path d="M10 18.6a2.1 2.1 0 0 0 4 0"/>',
    user: '<circle cx="12" cy="8" r="3.9"/><path d="M4.6 20c1.2-4 4-5.4 7.4-5.4S18.2 16 19.4 20"/>',
    chev: '<path d="m9.5 5 7 7-7 7"/>',
    back: '<path d="M11 5 4 12l7 7"/><path d="M4 12h16"/>',
    qr: '<path d="M4 4h6.2v6.2H4zM13.8 4H20v6.2h-6.2zM4 13.8h6.2V20H4z"/><path d="M13.8 13.8h2.4v2.4h-2.4zM17.6 17.6h2.4V20h-2.4zM13.8 18.4h2.2M18.4 13.8h1.6"/>',
    check: '<path d="m4.6 12.4 4.9 4.9L19.4 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    phone: '<path d="M6.9 3.2h3.2l1.6 4.3-2 1.4c1.2 2.6 3 4.4 5.6 5.6l1.4-2 4.3 1.6v3.2c0 1.7-1.4 3.1-3.1 3.1C9.5 20.4 3.6 14.5 3.6 6.3c0-1.7 1.4-3.1 3.1-3.1z"/>',
    mail: '<rect x="3" y="5.6" width="18" height="12.8" rx="2.2"/><path d="m3.8 7.2 8.2 5.7 8.2-5.7"/>',
    lock: '<rect x="5" y="10.4" width="14" height="10.2" rx="2.2"/><path d="M8.4 10.4V7.9a3.6 3.6 0 0 1 7.2 0v2.5"/><circle cx="12" cy="15.4" r="1.2"/>',
    file: '<path d="M6 3.2h7.6L18 7.6V20.8H6z"/><path d="M13.6 3.2v4.4H18M9 12.4h6M9 16.2h6"/>',
    clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.1 2"/>',
    alert: '<path d="M12 3.4 21.4 20H2.6z"/><path d="M12 9.6v4.6"/><circle cx="12" cy="17.2" r=".95" fill="currentColor" stroke="none"/>',
    eye: '<path d="M2.6 12S6.1 5.7 12 5.7 21.4 12 21.4 12 17.9 18.3 12 18.3 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="2.9"/>',
    pin: '<path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    copy: '<rect x="8.4" y="8.4" width="12" height="12" rx="2.2"/><path d="M15.6 8.4V5.6a1.6 1.6 0 0 0-1.6-1.6H5.6A1.6 1.6 0 0 0 4 5.6V14a1.6 1.6 0 0 0 1.6 1.6h2.8"/>',
    filter: '<path d="M4 6.2h16M7.2 12h9.6M10.2 17.8h3.6"/>',
    cattle: '<path d="M5.2 8.6C4.4 5.6 6.2 3.6 8 4.4M18.8 8.6c.8-3-1-5-2.8-4.2"/><path d="M6.4 9.4c0 5.6 2.4 9.4 5.6 9.4s5.6-3.8 5.6-9.4"/><circle cx="9.7" cy="11.2" r=".95" fill="currentColor" stroke="none"/><circle cx="14.3" cy="11.2" r=".95" fill="currentColor" stroke="none"/><path d="M10.4 15.4c.9.8 2.3.8 3.2 0"/>',
    sparkles: '<path d="m12 3.6 1.9 4.9 4.9 1.9-4.9 1.9L12 17.2l-1.9-4.9L5.2 10.4l4.9-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    history: '<path d="M3.8 12a8.2 8.2 0 1 0 2.6-6"/><path d="M3.4 3.6v4.2h4.2"/><path d="M12 8.2V12l2.8 1.8"/>',
    download: '<path d="M12 4v10.4"/><path d="m8.2 10.8 3.8 3.8 3.8-3.8"/><path d="M4.6 19.4h14.8"/>',
    edit: '<path d="M4 20h4.2L20 8.2 15.8 4 4 15.8z"/><path d="m13.8 6.2 4 4"/>',
    clipboard: '<rect x="5" y="4.6" width="14" height="16.2" rx="2.2"/><path d="M9 4.6V3.2h6v1.4"/><path d="M8.6 10h6.8M8.6 14h6.8M8.6 17.4h4"/>',
    arrowup: '<path d="M12 20V4"/><path d="m5.6 10.4 6.4-6.4 6.4 6.4"/>'
  };

  function icon(name, cls) {
    const p = ICO[name] || ICO.shield;
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  /* ---------- touro (logo) ---------- */
  const BULL = '<svg viewBox="0 0 200 200" aria-hidden="true">' +
    '<g fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round">' +
      '<path d="M68 62C46 58 30 40 26 18c18 2 34 14 44 32"/>' +
      '<path d="M132 62c22-4 38-22 42-44-18 2-34 14-44 32"/>' +
    '</g>' +
    '<path fill="currentColor" fill-rule="evenodd" d="M100 44c-15 0-27 7-33 18-9-1-17-5-23-11-2 13 4 24 14 30-3 8-4 17-4 26 0 29 20 51 46 51s46-22 46-51c0-9-1-18-4-26 10-6 16-17 14-30-6 6-14 10-23 11-6-11-18-18-33-18Zm-15 57a6 6 0 1 0 0.1 0Zm30 0a6 6 0 1 0 0.1 0Zm-18 29a3.5 3.5 0 1 0 0.1 0Zm12 0a3.5 3.5 0 1 0 0.1 0Z"/>' +
    '<g fill="currentColor">' +
      '<path d="M58 94c-11-4-22-2-28 5 5 8 17 11 27 7z"/>' +
      '<path d="M142 94c11-4 22-2 28 5-5 8-17 11-27 7z"/>' +
    '</g>' +
    '</svg>';

  function bullSVG(cls) {
    return BULL.replace('<svg ', '<svg class="' + (cls || '') + '" ');
  }

  /* ---------- desenho da marca ---------- */
  function markSVG(key, cls) {
    const inner = (window.DATA && window.DATA.marks && window.DATA.marks[key]) || '';
    return '<svg class="mark' + (cls ? ' ' + cls : '') + '" viewBox="0 0 120 120" aria-hidden="true">' + inner + '</svg>';
  }

  /* ---------- situação / badges ---------- */
  const SIT = {
    ativa: { t: 'Ativa', c: 'ok' },
    alerta: { t: 'Alerta de roubo', c: 'warn' },
    furto: { t: 'Roubada', c: 'bad' },
    verif: { t: 'Sob verificação', c: 'info' }
  };
  const SIT_LONGA = {
    ativa: 'Marca ativa, sem ocorrência registrada',
    alerta: 'Alerta de roubo comunicado às autoridades',
    furto: 'Animal/marca registrado como roubado',
    verif: 'Cadastro em verificação pela administração'
  };
  function statusBadge(s, noDot) {
    const x = SIT[s] || SIT.verif;
    return '<span class="badge badge--' + x.c + '">' + (noDot ? '' : '<i class="dot"></i>') + x.t + '</span>';
  }

  /* ---------- appbar / tabbar ---------- */
  function appbar(title, o) {
    o = o || {};
    const left = o.back
      ? '<button class="iconbtn" data-act="back" aria-label="Voltar">' + icon('back') + '</button>'
      : (o.left || '');
    return '<header class="appbar' + (o.dark ? ' appbar--dark' : '') + '">' + left +
      '<h1>' + esc(title) + '</h1>' +
      '<div class="appbar__right">' + (o.right || '') + '</div></header>';
  }

  const TABS = [
    { r: 'home', l: 'Início', i: 'home' },
    { r: 'mapa', l: 'Mapa', i: 'map' },
    { r: 'scan', l: 'Consultar', i: 'camera', fab: true },
    { r: 'busca', l: 'Buscar', i: 'search' },
    { r: 'sobre', l: 'Perfil', i: 'user' }
  ];

  function tabbar(route) {
    return '<nav class="tabbar" id="tabbar">' + TABS.map(function (t) {
      const on = route === t.r || (t.r === 'scan' && route === 'resultado');
      return '<button class="tab' + (t.fab ? ' tab--fab' : '') + (on ? ' is-on' : '') + '" data-go="' + t.r + '">' +
        icon(t.i) + '<span>' + t.l + '</span></button>';
    }).join('') + '</nav>';
  }

  /* ---------- toast / sheet ---------- */
  let toastTimer = null;
  function toast(msg, ic) {
    const host = document.getElementById('devscreen');
    if (!host) return;
    const old = host.querySelector('.toast');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = icon(ic || 'check') + '<span>' + esc(msg) + '</span>';
    host.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 3200);
  }

  function openSheet(html) {
    const host = document.getElementById('devscreen');
    if (!host) return;
    closeSheet();
    const wrap = document.createElement('div');
    wrap.className = 'sheet';
    wrap.setAttribute('data-sheet', '1');
    wrap.innerHTML = '<div class="sheet__box" role="dialog" aria-modal="true">' +
      '<div class="sheet__grip"></div><div class="sheet__body">' + html + '</div></div>';
    wrap.addEventListener('click', function (e) { if (e.target === wrap) closeSheet(); });
    host.appendChild(wrap);
  }
  function closeSheet() {
    document.querySelectorAll('[data-sheet]').forEach(function (n) { n.remove(); });
  }

  /* ---------- qr ---------- */
  function qr(seed, size) {
    if (window.DATA && typeof window.DATA.qrSVG === 'function') return window.DATA.qrSVG(seed, size);
    return '';
  }

  /* ---------- formulário ---------- */
  function val(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
  }

  /* ---------- navegação lateral ---------- */
  const ROLES = [
    { r: 'publico', l: 'População', i: 'user', d: 'Consulta e denúncia' },
    { r: 'produtor', l: 'Produtor rural', i: 'cattle', d: 'Marca, rebanho e alertas' },
    { r: 'policia', l: 'Polícia / autoridades', i: 'shield', d: 'Acesso ampliado auditado' },
    { r: 'admin', l: 'Administração', i: 'clipboard', d: 'Validação de cadastros' }
  ];

  const NAVOF = {
    publico: [
      ['home', 'Início', 'home'],
      ['scan', 'Consultar por foto', 'camera'],
      ['busca', 'Busca manual', 'search'],
      ['mapa', 'Mapa de ocorrências', 'map'],
      ['denunciar', 'Comunicar ocorrência', 'alert'],
      ['sobre', 'Sobre o projeto', 'shield']
    ],
    produtor: [
      ['prod', 'Painel do produtor', 'cattle'],
      ['cadastro', 'Cadastrar marca', 'plus'],
      ['rebanho', 'Meu rebanho', 'list'],
      ['prod-ocorrencias', 'Minhas ocorrências', 'alert'],
      ['scan', 'Consultar por foto', 'camera'],
      ['mapa', 'Mapa de ocorrências', 'map']
    ],
    policia: [
      ['pol', 'Painel de autoridades', 'shield'],
      ['pol-ocorrencias', 'Ocorrências', 'alert'],
      ['pol-auditoria', 'Trilha de auditoria', 'history'],
      ['scan', 'Consultar por foto', 'camera'],
      ['mapa', 'Mapa de ocorrências', 'map']
    ],
    admin: [
      ['admin', 'Validação de cadastros', 'clipboard'],
      ['admin-pend', 'Pendências', 'clock'],
      ['pol-auditoria', 'Trilha de auditoria', 'history'],
      ['mapa', 'Mapa de ocorrências', 'map']
    ]
  };
  const ROUTE_OF = {};
  Object.keys(NAVOF).forEach(function (role) {
    NAVOF[role].forEach(function (n) { ROUTE_OF[n[0]] = role; });
  });

  return {
    esc: esc, num: num, icon: icon, ICO: ICO,
    bullSVG: bullSVG, markSVG: markSVG,
    SIT: SIT, SIT_LONGA: SIT_LONGA, statusBadge: statusBadge,
    appbar: appbar, tabbar: tabbar, TABS: TABS,
    toast: toast, openSheet: openSheet, closeSheet: closeSheet,
    qr: qr, val: val,
    ROLES: ROLES, NAVOF: NAVOF, ROUTE_OF: ROUTE_OF
  };
})();
