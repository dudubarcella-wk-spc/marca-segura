/* ============================================================
   MARCA SEGURA — app.js
   Estado, roteamento, eventos e animações do protótipo.
   ============================================================ */
(function () {
  'use strict';
  const U = window.MS, V = window.VIEWS, D = window.DATA;
  const icon = U.icon;

  const SHARED = ['home', 'scan', 'busca', 'mapa', 'denunciar', 'sobre', 'marca', 'qr', 'resultado', 'cadastro-ok'];
  const state = {
    role: 'publico',
    route: 'home',
    params: {},
    wizard: 1,
    formulario: {
      mark: 'jb', nome: '', reg: '', mun: 'Alegrete', uf: 'RS', hectares: '', inscricao: '',
      prop: '', tel: '', email: '', doc: '', rebanho: '', racas: '', sistema: 'Cria'
    },
    reportTab: 'roubo',
    reportDone: null,
    filtros: { q: '', sit: 'todas' },
    pin: null,
    pendencias: D.pendencias.slice(),
    protocolo: 'MS-2026-0142'
  };

  let hist = [];
  let scanTimers = [];

  /* --------------------------- dono da rota --------------------------- */
  function ownerOf(route) {
    if (SHARED.indexOf(route) >= 0) return null;
    const map = {
      prod: 'produtor', cadastro: 'produtor', rebanho: 'produtor', 'prod-ocorrencias': 'produtor',
      pol: 'policia', 'pol-ocorrencias': 'policia', 'pol-auditoria': 'policia', 'pol-marca': 'policia',
      admin: 'admin', 'admin-pend': 'admin'
    };
    return map[route] || null;
  }

  /* ------------------------------ render ------------------------------ */
  function render(keepScroll) {
    const screen = document.getElementById('screen');
    const dev = document.getElementById('devscreen');
    const tb = document.getElementById('tabbar');
    const prev = keepScroll ? screen.scrollTop : 0;

    const view = V[state.route] || V.home;
    screen.innerHTML = view(state);

    dev.setAttribute('data-theme', state.route === 'scan' ? 'dark' : '');
    screen.classList.toggle('is-cam', state.route === 'scan');

    /* tabbar */
    tb.className = 'tabbar';
    tb.style.display = state.route === 'scan' ? 'none' : '';
    tb.innerHTML = U.TABS.map(function (t) {
      const on = state.route === t.r || (t.r === 'scan' && state.route === 'resultado');
      return '<button class="tab' + (t.fab ? ' tab--fab' : '') + (on ? ' is-on' : '') + '" data-go="' + t.r + '">' +
        icon(t.i) + '<span>' + t.l + '</span></button>';
    }).join('');

    /* sidebar */
    document.getElementById('rolepick').innerHTML = U.ROLES.map(function (r) {
      return '<button class="role' + (state.role === r.r ? ' is-on' : '') + '" data-act="role" data-role="' + r.r + '" title="' + r.d + '">' +
        icon(r.i) + '<span>' + r.l + '</span></button>';
    }).join('');

    document.getElementById('navlist').innerHTML = (U.NAVOF[state.role] || []).map(function (n, i) {
      return '<button class="navitem' + (state.route === n[0] ? ' is-on' : '') + '" data-go="' + n[0] + '">' +
        '<span class="navitem__idx">' + String(i + 1).padStart(2, '0') + '</span>' +
        icon(n[2]) + '<span>' + n[1] + '</span></button>';
    }).join('');

    if (keepScroll) screen.scrollTop = prev;
    else screen.scrollTop = 0;
  }

  function go(route, params) {
    clearScan();
    if (state.route !== route) hist.push({ route: state.route, params: state.params });
    if (hist.length > 40) hist.shift();
    state.route = route;
    state.params = params || {};
    if (route === 'denunciar') { state.reportDone = null; }
    try {
      history.replaceState(null, '', '#' + route + (params && params.id ? '/' + encodeURIComponent(params.id) : ''));
    } catch (err) {}
    const owner = ownerOf(route);
    if (owner && owner !== state.role) state.role = owner;
    render();
  }

  function back() {
    clearScan();
    const prev = hist.pop();
    if (prev) { state.route = prev.route; state.params = prev.params || {}; render(); }
    else go('home');
  }

  function clearScan() {
    scanTimers.forEach(function (t) { clearTimeout(t); });
    scanTimers = [];
    const ov = document.querySelector('.scanover');
    if (ov) ov.remove();
  }

  /* --------------------------- animação de scan --------------------------- */
  function startScan() {
    const cam = document.querySelector('.cam');
    if (!cam || document.querySelector('.scanover')) return;
    const passos = [
      'Detectando o desenho da marca',
      'Extraindo traços e contornos',
      'Comparando com o cadastro estadual',
      'Verificando alertas e ocorrências'
    ];
    const ov = document.createElement('div');
    ov.className = 'scanover';
    ov.innerHTML = '<div class="scanline"></div>' +
      '<div class="scanover__head"><p class="eyebrow">IA · visão computacional</p><h2>Analisando a marca…</h2></div>' +
      '<div class="scanover__steps">' + passos.map(function (p, i) {
        return '<div class="scanstep" data-i="' + i + '"><span class="tick">' + icon('check') + '</span><span>' + p + '</span></div>';
      }).join('') + '</div>';
    cam.appendChild(ov);

    const nodes = Array.prototype.slice.call(ov.querySelectorAll('.scanstep'));
    nodes[0].classList.add('is-live');
    passos.forEach(function (p, i) {
      scanTimers.push(setTimeout(function () {
        nodes[i].classList.remove('is-live');
        nodes[i].classList.add('is-done');
        if (nodes[i + 1]) nodes[i + 1].classList.add('is-live');
      }, 480 + i * 470));
    });
    scanTimers.push(setTimeout(function () {
      if (state.route === 'scan') go('resultado');
    }, 480 + passos.length * 470 + 260));
  }

  /* ----------------------------- busca viva ----------------------------- */
  function refreshBusca() {
    const box = document.getElementById('resultados');
    if (!box) return;
    box.innerHTML = V.resultadosBusca(state);
    document.querySelectorAll('[data-act="filtro"]').forEach(function (c) {
      c.classList.toggle('is-on', c.getAttribute('data-sit') === (state.filtros.sit || 'todas'));
    });
  }

  /* ----------------------------- wizard ----------------------------- */
  function captureStep() {
    const set = function (id, key) {
      const el = document.getElementById(id);
      if (el) state.formulario[key] = el.value;
    };
    const st = state.wizard;
    if (st === 1) { set('c-mark', 'mark'); set('c-nome', 'nome'); set('c-reg', 'reg'); }
    if (st === 2) { set('c-nome', 'nome'); set('c-mun', 'mun'); set('c-uf', 'uf'); set('c-ha', 'hectares'); set('c-ie', 'inscricao'); }
    if (st === 3) { set('c-prop', 'prop'); set('c-tel', 'tel'); set('c-email', 'email'); set('c-doc', 'doc'); }
    if (st === 4) { set('c-rebanho', 'rebanho'); set('c-racas', 'racas'); set('c-sistema', 'sistema'); }
  }
  function validStep() {
    const st = state.wizard, f = state.formulario;
    if (st === 1 && !f.nome.trim()) { U.toast('Informe o nome da propriedade.', 'alert'); return false; }
    if (st === 3 && (!f.prop.trim() || !f.doc.trim())) { U.toast('Informe o proprietário e o CPF/CNPJ.', 'alert'); return false; }
    if (st === 4 && !String(f.rebanho).trim()) { U.toast('Informe o tamanho do rebanho.', 'alert'); return false; }
    return true;
  }

  /* ----------------------------- ações ----------------------------- */
  const ACTIONS = {
    role: function (el) {
      state.role = el.getAttribute('data-role');
      const first = (U.NAVOF[state.role] || [['home']])[0][0];
      go(first);
    },
    back: back,
    shutter: startScan,
    flash: function () { U.toast('Lanterna ligada · simulação', 'sparkles'); },
    gallery: function () { U.toast('Escolha uma foto da galeria · simulação', 'file'); },
    ajuda: function () {
      U.openSheet('<h3>Como fotografar</h3><p>Enquadre o desenho da marca sob boa luz, sem sombras e o mais próximo possível.</p>' +
        '<div class="note note--gold">' + icon('alert') + '<div>A leitura é um <b>indício</b>, não prova de propriedade.</div></div>' +
        '<button class="btn btn--dark pad-t" data-act="sheet-close">Entendi</button>');
    },
    'sheet-close': function () { U.closeSheet(); },
    contato: function () {
      U.openSheet('<h3>Contato protegido</h3><p>Envie uma mensagem ao proprietário. Seus dados não são exibidos e o contato é reservado.</p>' +
        '<div class="field"><label>Motivo do contato</label><select class="input"><option>Avistei um animal com esta marca</option>' +
        '<option>Quero negociar compra</option><option>Outro assunto</option></select></div>' +
        '<div class="field pad-t"><label>Sua mensagem</label><textarea class="input" rows="3" placeholder="Descreva a situação"></textarea></div>' +
        '<button class="btn btn--dark pad-t" data-act="contato-enviar">' + icon('lock') + ' Enviar com segurança</button>');
    },
    'contato-enviar': function () { U.closeSheet(); U.toast('Mensagem enviada ao proprietário.', 'check'); },
    notif: function () { U.toast('2 avisos: alerta em Bagé e consulta à sua marca.', 'bell'); },
    filtro: function (el) {
      state.filtros.sit = el.getAttribute('data-sit');
      refreshBusca();
    },
    rtab: function (el) {
      state.reportTab = el.getAttribute('data-tab');
      render();
    },
    'report-submit': function () {
      const qtd = document.getElementById('f-qtd');
      const tipo = state.reportTab === 'suspeito' ? 'SU' : 'RF';
      state.reportDone = 'MS-2026-' + tipo + '-' + String(1000 + Math.floor(Math.random() * 8999));
      if (qtd) state.formulario.rebanho = qtd.value;
      U.toast('Comunicação registrada e enviada.', 'shield-check');
      render();
    },
    pin: function (el) {
      const id = el.getAttribute('data-id');
      state.pin = state.pin === id ? null : id;
      render(true);
    },
    fullscreen: function () { U.toast('Mapa ampliado disponível na versão final.', 'map'); },
    'baixar-qr': function () { U.toast('QR Code salvo na galeria · simulação', 'download'); },
    compartilhar: function () { U.toast('Link de consulta copiado.', 'copy'); },
    'wz-next': function () {
      captureStep();
      if (!validStep()) return;
      state.wizard = Math.min(4, state.wizard + 1);
      render();
    },
    'wz-prev': function () {
      captureStep();
      state.wizard = Math.max(1, state.wizard - 1);
      render();
    },
    'wz-finish': function () {
      captureStep();
      if (!validStep()) return;
      const p = state.protocolo;
      U.toast('Cadastro enviado para validação.', 'shield-check');
      state.wizard = 1;
      state.formulario = { mark: 'jb', nome: '', reg: '', mun: 'Alegrete', uf: 'RS', hectares: '', inscricao: '', prop: '', tel: '', email: '', doc: '', rebanho: '', racas: '', sistema: 'Cria' };
      go('cadastro-ok', { protocolo: p });
    },
    aprovar: function (el) {
      const id = el.getAttribute('data-id');
      state.pendencias = state.pendencias.filter(function (p) { return p.id !== id; });
      U.toast('Cadastro aprovado e publicado.', 'shield-check');
      render();
    },
    recusar: function (el) {
      const id = el.getAttribute('data-id');
      state.pendencias = state.pendencias.filter(function (p) { return p.id !== id; });
      U.toast('Cadastro recusado. Notificação enviada.', 'x');
      render();
    },
    'exportar-auditoria': function () { U.toast('Relatório de auditoria exportado · simulação', 'download'); },
    'filtro-occ': function () { U.toast('Filtros por gravidade e data em breve.', 'filter'); }
  };

  /* ----------------------------- eventos ----------------------------- */
  document.addEventListener('click', function (e) {
    const a = e.target.closest('[data-act]');
    if (a) {
      const fn = ACTIONS[a.getAttribute('data-act')];
      if (fn) { e.preventDefault(); fn(a); }
      return;
    }
    const g = e.target.closest('[data-go]');
    if (g) {
      e.preventDefault();
      const tab = g.getAttribute('data-tab');
      if (tab) state.reportTab = tab;
      const id = g.getAttribute('data-id');
      go(g.getAttribute('data-go'), id ? { id: id } : undefined);
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'q') {
      state.filtros.q = e.target.value;
      refreshBusca();
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') U.closeSheet();
  });

  /* ------------------------------ boot ------------------------------ */
  function fromHash() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    if (!h) return false;
    const parts = h.split('/');
    const r = parts[0];
    if (!V[r] || ['marcaRow', 'ocorrenciaRow', 'resultadosBusca', 'tiles'].indexOf(r) >= 0) return false;
    state.route = r;
    state.params = parts[1] ? { id: decodeURIComponent(parts[1]) } : {};
    const owner = ownerOf(r);
    if (owner) state.role = owner;
    return true;
  }

  window.addEventListener('hashchange', function () {
    if (fromHash()) render();
  });

  function init() {
    if (!fromHash()) go('home');
    else render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
