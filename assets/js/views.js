/* ============================================================
   MARCA SEGURA — views.js (público)
   Cada view devolve uma string HTML. Estado vem de app.js.
   ============================================================ */
(function () {
  'use strict';
  const U = window.MS;
  const esc = U.esc, icon = U.icon, bull = U.bullSVG, mark = U.markSVG,
    badge = U.statusBadge, appbar = U.appbar, SIT = U.SIT, qr = U.qr;
  const D = window.DATA;
  const marcaDe = (id) => D.marcas.find((m) => m.id === id) || D.marcas[0];
  const V = {};

  /* ---------------------------------------------------------- */
  V.marcaRow = function (m, attrs) {
    return '<button class="row row--btn" data-go="marca" data-id="' + m.id + '" ' + (attrs || '') + '>' +
      '<span class="markbox markbox--sm">' + mark(m.mark) + '</span>' +
      '<span class="row__main"><b>' + esc(m.nome) + '</b>' +
      '<small>' + icon('pin') + ' ' + esc(m.mun) + ' · ' + m.uf + ' &nbsp;·&nbsp; ' + esc(m.propMask) + '</small></span>' +
      badge(m.status) + icon('chev', 'row__chev') + '</button>';
  };

  V.ocorrenciaRow = function (o) {
    const m = marcaDe(o.marcaId);
    const cls = o.gravidade === 'alta' ? 'bad' : o.gravidade === 'media' ? 'warn' : 'neutral';
    const tipo = o.tipo === 'roubo' ? 'Roubo' : o.tipo === 'furto' ? 'Furto' : 'Suspeita';
    return '<button class="row row--btn" data-go="pol-marca" data-id="' + m.id + '">' +
      '<span class="markbox markbox--sm">' + mark(m.mark) + '</span>' +
      '<span class="row__main"><b>' + tipo + ' · ' + esc(m.nome) + '</b>' +
      '<small>' + icon('clock') + ' ' + esc(o.data) + ' · ' + esc(o.mun) + ' · ' + o.qtd + ' animais</small></span>' +
      '<span class="badge badge--' + cls + '"><i class="dot"></i>' + (o.status === 'aberta' ? 'Aberta' : o.status === 'resolvida' ? 'Resolvida' : 'Verificação') + '</span>' +
      icon('chev', 'row__chev') + '</button>';
  };

  V.tiles = function () {
    return '<div class="tiles">' +
      '<button class="tile" data-go="scan"><span class="tile__ic">' + icon('camera') + '</span><b>Consultar marca</b><small>Fotografe e identifique pela IA</small></button>' +
      '<button class="tile tile--gold" data-go="cadastro"><span class="tile__ic">' + icon('plus') + '</span><b>Cadastrar marca</b><small>Registre seu rebanho</small></button>' +
      '<button class="tile tile--alert" data-go="denunciar"><span class="tile__ic">' + icon('alert') + '</span><b>Denunciar roubo</b><small>Alerta às autoridades</small></button>' +
      '<button class="tile" data-go="denunciar" data-tab="suspeito"><span class="tile__ic">' + icon('eye') + '</span><b>Animal suspeito</b><small>Vi animal sem dono aparente</small></button>' +
      '</div>';
  };

  /* ------------------------------ HOME ------------------------------ */
  V.home = function () {
    const alertas = D.alertas.slice(0, 3).map((a) =>
      '<div class="row"><span class="markbox markbox--sm markbox--' + (a.nivel === 'alto' ? 'bad' : 'warn') + '">' +
      icon(a.nivel === 'alto' ? 'alert' : 'bell') + '</span>' +
      '<span class="row__main"><b>' + esc(a.titulo) + '</b><small>' + icon('pin') + ' ' + esc(a.mun) + ' · ' + esc(a.quando) + '</small></span></div>'
    ).join('');

    return '<div class="view">' +
      appbar('MARCA SEGURA', {
        right: '<button class="iconbtn" data-go="sobre" aria-label="Sobre">' + icon('bell') + '</button>'
      }) +

      '<div class="hero">' +
      '<div class="hero__bull">' + bull() + '</div>' +
      '<div class="hero__brand"><span class="minibull">' + bull() + '</span><span>SEU GADO IDENTIFICADO</span></div>' +
      '<h2>O campo mais seguro começa por uma marca.</h2>' +
      '<p>Fotografe a marca do animal e descubra se há cadastro, alerta de roubo ou ocorrência na região.</p>' +
      '<div class="pad-t"><button class="btn btn--primary" data-go="scan">' + icon('camera') + ' Consultar por fotografia</button></div>' +
      '</div>' +

      '<div class="sect"><h2>Serviços disponíveis</h2><span class="demo-note">Protótipo</span></div>' +
      V.tiles() +

      '<div class="sect"><h2>Alertas recentes</h2><button class="more" data-go="mapa">Ver mapa ' + icon('chev') + '</button></div>' +
      '<div class="list">' + alertas + '</div>' +

      '<div class="pad pad-t"><div class="note note--gold">' + icon('shield') +
      '<div><b>Consulta pública e protegida.</b> A população vê marca, município e situação. Dados pessoais do proprietário ficam protegidos pela LGPD.</div></div></div>' +

      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo da interface do aplicativo.</p>' +
      '</div>';
  };

  /* ------------------------------ SCAN ------------------------------ */
  V.scan = function () {
    return '<div class="view view--cam"><div class="cam">' +
      '<div class="cam__top">' +
      '<button class="cam__iconbtn" data-act="back" aria-label="Fechar">' + icon('x') + '</button>' +
      '<h1>Identificar marca</h1>' +
      '<button class="cam__iconbtn" data-act="flash" aria-label="Iluminação">' + icon('sparkles') + '</button>' +
      '</div>' +
      '<div class="cam__feed"><div class="hide-tex"></div></div>' +
      '<div class="cam__shade"></div>' +
      '<div class="frame"><i></i><i></i><i></i><i></i>' +
      '<div class="frame__bull">' + bull() + '</div>' +
      '<div class="frame__hint">Enquadre o desenho da marca</div></div>' +
      '<div class="cam__bottom">' +
      '<p class="cam__hint">' + icon('sparkles') + ' A IA compara o desenho com o cadastro estadual</p>' +
      '<div class="shutterrow">' +
      '<button class="cam__util" data-act="gallery" aria-label="Galeria">' + icon('file') + '</button>' +
      '<button class="shutter" data-act="shutter" aria-label="Fotografar"><i></i></button>' +
      '<button class="cam__util" data-act="ajuda" aria-label="Ajuda">' + icon('qr') + '</button>' +
      '</div></div>' +
      '</div></div>';
  };

  /* ---------------------------- RESULTADO ---------------------------- */
  V.resultado = function () {
    const top = D.marcas[0], s2 = D.marcas[1], s3 = D.marcas[2];
    const linha = (m, pct, cls) =>
      '<div class="matchcard">' +
      '<span class="markbox markbox--sm">' + mark(m.mark) + '</span>' +
      '<div class="matchcard__body"><b>' + esc(m.nome) + '</b>' +
      '<small>' + icon('pin') + ' ' + esc(m.mun) + ' · ' + m.uf + '</small>' +
      '<div class="conf ' + cls + '"><div class="conf__top"><b>' + pct + '% similar</b><span>' + (pct > 70 ? 'média' : 'baixa') + '</span></div>' +
      '<div class="conf__bar"><i style="width:' + pct + '%"></i></div></div></div>' +
      '<button class="btn btn--xs btn--ghost" data-go="marca" data-id="' + m.id + '">Ver</button></div>';

    return '<div class="view">' +
      appbar('Resultado da consulta', {
        back: true,
        right: '<button class="iconbtn" data-go="scan" aria-label="Nova foto">' + icon('camera') + '</button>'
      }) +
      '<div class="pad"><div class="note note--alert">' + icon('alert') +
      '<div><b>Isto é um indício, não prova de propriedade.</b> A leitura por imagem é aproximada. Confirme sempre com o cadastro e, em caso de suspeita, com as autoridades.</div></div></div>' +

      '<div class="sect"><h2>Melhor correspondência</h2><span class="demo-note">' + icon('sparkles') + ' 92% similar</span></div>' +
      '<div class="list"><div class="matchcard matchcard--top">' +
      '<span class="ribbon">Mais provável</span>' +
      '<span class="markbox markbox--md">' + mark(top.mark) + '</span>' +
      '<div class="matchcard__body"><b>' + esc(top.nome) + '</b>' +
      '<small>' + icon('pin') + ' ' + esc(top.mun) + ' · ' + top.uf + '</small>' +
      '<small>' + icon('user') + ' ' + esc(top.propMask) + '</small>' +
      '<div class="conf"><div class="conf__top"><b>92% de similaridade</b><span>alta</span></div>' +
      '<div class="conf__bar"><i style="width:92%"></i></div></div>' +
      '<div class="pad-t">' + badge(top.status) + '</div>' +
      '<div class="btn-row pad-t"><button class="btn btn--sm btn--dark" data-go="marca" data-id="' + top.id + '">Ver cadastro</button>' +
      '<button class="btn btn--sm btn--ghost" data-go="denunciar">Ocorrência</button></div>' +
      '</div></div></div>' +

      '<div class="sect"><h2>Outras correspondências</h2></div>' +
      '<div class="list">' + linha(s2, 74, 'conf--mid') + linha(s3, 61, 'conf--low') + '</div>' +

      '<div class="pad pad-t"><div class="note note--info">' + icon('shield') +
      '<div>Proprietário e contato são protegidos. Para falar com o responsável, use o <b>contato protegido</b> na tela do cadastro.</div></div></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo · resultado simulado.</p>' +
      '</div>';
  };

  /* ------------------------------ MARCA ------------------------------ */
  V.marca = function (s) {
    const m = marcaDe(s.params.id);
    const dono = s.role === 'produtor' || s.role === 'policia';
    const badgeCls = m.status === 'furto' ? ' markbox--bad' : m.status === 'alerta' ? ' markbox--warn' : '';
    const occ = D.ocorrencias.filter((o) => o.marcaId === m.id);
    const ribbon = m.status === 'ativa' ? '' : '<span class="ribbon">' + (m.status === 'furto' ? 'Roubada' : m.status === 'alerta' ? 'Alerta ativo' : 'Sob verificação') + '</span>';

    const kv = (k, v) => '<div class="kv"><span class="kv__k">' + k + '</span><span class="kv__v">' + v + '</span></div>';

    const contato = dono
      ? '<div class="card card--pad stack">' +
      '<div class="flex between"><b class="small">Contato do proprietário</b><span class="badge badge--neutral">Visão ampliada</span></div>' +
      kv('Proprietário', esc(m.prop)) +
      kv('Telefone', esc(m.tel)) +
      kv('E-mail', esc(m.email)) +
      kv('CPF/CNPJ', esc(m.doc)) +
      kv('Inscrição estadual', esc(m.inscricao)) +
      '</div>'
      : '<div class="card card--pad stack">' +
      '<b class="small">Contato protegido</b>' +
      '<p class="tiny muted">Por segurança e LGPD, o contato direto não é exibido. Enviamos sua mensagem ao proprietário e às autoridades.</p>' +
      '<button class="btn btn--dark btn--sm" data-act="contato">' + icon('lock') + ' Falar com o proprietário</button>' +
      '</div>';

    return '<div class="view">' +
      appbar('Cadastro da marca', {
        back: true,
        right: '<button class="iconbtn" data-go="qr" data-id="' + m.id + '" aria-label="QR Code">' + icon('qr') + '</button>'
      }) +
      '<div class="pad"><div class="markbox markbox--lg' + badgeCls + '">' + mark(m.mark) + ribbon + '</div></div>' +
      '<div class="pad pad-t center stack">' +
      '<div>' + badge(m.status) + '</div>' +
      '<div><h2 class="h2">' + esc(m.nome) + '</h2>' +
      '<p class="small muted">' + esc(m.mun) + ' · ' + m.uf + ' &nbsp;·&nbsp; ' + esc(m.propMask) + '</p></div>' +
      '<p class="tiny muted">' + U.SIT_LONGA[m.status] + '</p>' +
      '</div>' +

      '<div class="pad pad-t">' + contato + '</div>' +

      '<div class="sect"><h2>Dados do cadastro</h2></div>' +
      '<div class="pad"><div class="card card--pad">' +
      kv('Código', '<b>' + m.code + '</b>') +
      kv('Registro', esc(m.reg)) +
      kv('Ano', String(m.ano)) +
      kv('Rebanho', U.num(m.rebanho) + ' cabeças') +
      kv('Raças', esc(m.racas)) +
      kv('Sistema', esc(m.sistema)) +
      kv('Área', U.num(m.hectares) + ' ha') +
      kv('Atualizado', esc(m.atualizado)) +
      '</div></div>' +

      (occ.length ? '<div class="sect"><h2>Ocorrências desta marca</h2></div><div class="list">' +
        occ.map(V.ocorrenciaRow).join('') + '</div>' : '') +

      '<div class="pad pad-t"><div class="btn-row">' +
      '<button class="btn btn--dark" data-go="denunciar">' + icon('alert') + ' Comunicar ocorrência</button>' +
      '<button class="btn btn--ghost" data-go="qr" data-id="' + m.id + '">' + icon('qr') + ' QR de consulta</button>' +
      '</div></div>' +

      (s.role === 'policia' ? '<div class="pad pad-t"><div class="note note--info">' + icon('history') +
        '<div><b>Acesso auditado.</b> Esta consulta ampliada fica registrada na trilha de auditoria com agente, data e finalidade.</div></div></div>' : '') +

      '<p class="tiny muted center pad-t pad-b">Cadastro fictício para demonstração.</p>' +
      '</div>';
  };

  /* ------------------------------ BUSCA ------------------------------ */
  V.resultadosBusca = function (s) {
    const q = (s.filtros.q || '').toLowerCase().trim();
    const sit = s.filtros.sit || 'todas';
    const lista = D.marcas.filter((m) => {
      const okSit = sit === 'todas' || m.status === sit;
      if (!okSit) return false;
      if (!q) return true;
      return (m.nome + ' ' + m.mun + ' ' + m.code + ' ' + m.prop + ' ' + m.mark).toLowerCase().indexOf(q) >= 0;
    });
    if (!lista.length) {
      return '<div class="empty">' + icon('search') + '<b>Nenhuma marca encontrada</b>' +
        '<small>Tente outro nome, município ou código.</small></div>';
    }
    return lista.map((m) => V.marcaRow(m)).join('');
  };

  V.busca = function (s) {
    const chips = [['todas', 'Todas'], ['ativa', 'Ativas'], ['alerta', 'Com alerta'], ['verif', 'Em verificação']]
      .map((c) => '<button class="chip' + ((s.filtros.sit || 'todas') === c[0] ? ' is-on' : '') +
        '" data-act="filtro" data-sit="' + c[0] + '">' + c[1] + '</button>').join('');
    return '<div class="view">' +
      appbar('Buscar marca', { right: '<button class="iconbtn" data-go="qr" aria-label="QR Code">' + icon('qr') + '</button>' }) +
      '<div class="pad"><div class="searchbar">' + icon('search') +
      '<input id="q" type="search" placeholder="Nome, fazenda, município ou código" value="' + esc(s.filtros.q || '') + '"></div></div>' +
      '<div class="sect"><h2>Filtrar por situação</h2></div>' +
      '<div class="chiprow">' + chips + '</div>' +
      '<div class="sect"><h2>Marcas cadastradas</h2><span class="tiny muted">' + D.marcas.length + ' no município piloto</span></div>' +
      '<div class="list" id="resultados">' + V.resultadosBusca(s) + '</div>' +
      '<div class="pad pad-t"><div class="note note--gold">' + icon('shield') +
      '<div>A busca pública mostra <b>marca, município e situação</b>. Dados pessoais permanecem protegidos.</div></div></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo · dados fictícios.</p>' +
      '</div>';
  };

  /* ---------------------------- DENUNCIAR ---------------------------- */
  V.denunciar = function (s) {
    if (s.reportDone) {
      return '<div class="view">' + appbar('Ocorrência registrada', { back: true }) +
        '<div class="success"><div class="success__orb">' + icon('check') + '</div>' +
        '<h2>Comunicação enviada</h2>' +
        '<p>O alerta foi enviado às autoridades e ao proprietário da marca. Você pode acompanhar pelo protocolo abaixo.</p>' +
        '<div class="protocol">' + esc(s.reportDone) + '</div>' +
        '<div class="note note--info pad-t">' + icon('shield') +
        '<div>Seu contato não é exibido publicamente. A comunicação é protegida e auditada.</div></div>' +
        '<div class="btn-row pad-t"><button class="btn btn--dark" data-go="home">Voltar ao início</button>' +
        '<button class="btn btn--ghost" data-go="mapa">Ver mapa</button></div>' +
        '</div></div>';
    }
    const tab = s.reportTab || 'roubo';
    const seg = '<div class="seg">' +
      '<button data-act="rtab" data-tab="roubo" class="' + (tab === 'roubo' ? 'is-on' : '') + '">Roubo / furto</button>' +
      '<button data-act="rtab" data-tab="suspeito" class="' + (tab === 'suspeito' ? 'is-on' : '') + '">Animal suspeito</button>' +
      '</div>';

    const opts = D.marcas.map((m) => '<option value="' + m.id + '">' + esc(m.nome) + ' · ' + m.code + '</option>').join('');
    const muns = D.municipios.map((m) => '<option>' + esc(m) + '</option>').join('');

    const form = tab === 'roubo'
      ? '<div class="form-stack">' +
      '<div class="field"><label>Marca do animal <span class="req">*</span></label><select class="input" id="f-marca">' + opts + '</select></div>' +
      '<div class="grid2"><div class="field"><label>Quantidade</label><input class="input" id="f-qtd" type="number" min="1" value="1"></div>' +
      '<div class="field"><label>Data</label><input class="input" id="f-data" type="date" value="2026-12-10"></div></div>' +
      '<div class="field"><label>Município</label><select class="input" id="f-mun">' + muns + '</select></div>' +
      '<div class="field"><label>Nº do Boletim de Ocorrência</label><input class="input" id="f-bo" placeholder="Opcional — ex.: BO 2026/4471"></div>' +
      '<div class="field"><label>Descrição</label><textarea class="input" id="f-desc" rows="3" placeholder="O que aconteceu, local e horário aproximado"></textarea></div>' +
      '<div class="drop"><span class="drop__ic">' + icon('camera') + '</span><b>Anexar foto ou documento</b><small>Opcional · JPG, PNG ou PDF</small></div>' +
      '<div class="note note--alert">' + icon('alert') + '<div>Ao enviar, o alerta é comunicado às autoridades e o status da marca passa a <b>comunicada como roubada</b>.</div></div>' +
      '<button class="btn btn--danger" data-act="report-submit">' + icon('alert') + ' Comunicar roubo / furto</button>' +
      '</div>'
      : '<div class="form-stack">' +
      '<div class="field"><label>Município</label><select class="input" id="f-mun">' + muns + '</select></div>' +
      '<div class="field"><label>Local aproximado</label><input class="input" id="f-local" placeholder="Estrada, potreiro ou referência"></div>' +
      '<div class="field"><label>Marca observada</label><input class="input" id="f-marca-txt" placeholder="Descreva o desenho ou envie uma foto"></div>' +
      '<div class="field"><label>Descrição</label><textarea class="input" id="f-desc" rows="3" placeholder="Condição do animal, quantidade, se estava sozinho"></textarea></div>' +
      '<div class="drop"><span class="drop__ic">' + icon('camera') + '</span><b>Fotografar a marca</b><small>A IA tenta identificar o cadastro</small></div>' +
      '<div class="note note--gold">' + icon('shield') + '<div>Suspeitas são encaminhadas para verificação. A marca só é marcada como irregular após análise.</div></div>' +
      '<button class="btn btn--dark" data-act="report-submit">' + icon('eye') + ' Comunicar animal suspeito</button>' +
      '</div>';

    return '<div class="view">' + appbar('Comunicar ocorrência', { back: true }) +
      '<div class="pad">' + seg + '</div>' +
      '<div class="pad pad-t">' + form + '</div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo · nenhum dado real é enviado.</p>' +
      '</div>';
  };

  /* ------------------------------ MAPA ------------------------------ */
  V.mapa = function (s) {
    const cor = { alto: 'var(--vermelho)', medio: 'var(--laranja)', baixo: 'var(--verde-600)' };
    const pins = D.regioes.map((r) => {
      const on = s.pin === r.id ? ' is-on' : '';
      return '<g class="pin' + on + '" data-act="pin" data-id="' + r.id + '" transform="translate(' + r.x + ' ' + r.y + ')">' +
        '<circle class="halo" r="' + (8 + r.ocorrencias * 1.6) + '" fill="' + cor[r.nivel] + '"/>' +
        '<circle class="core" r="' + (4 + Math.min(4, r.ocorrencias / 3)) + '" fill="' + cor[r.nivel] + '" stroke="rgba(255,255,255,.85)" stroke-width="1.2"/>' +
        '</g>';
    }).join('');

    const sel = s.pin ? D.regioes.find((r) => r.id === s.pin) : null;
    const total = D.regioes.reduce((a, r) => a + r.ocorrencias, 0);
    const abertas = D.ocorrencias.filter((o) => o.status !== 'resolvida').length;

    const card = '<div class="mapcard">' +
      '<div class="mapcard__head"><div><b>' + (sel ? esc(sel.nome) : 'Rio Grande do Sul') + '</b>' +
      '<div class="tiny muted">' + (sel ? 'Região monitorada' : 'Mapa de ocorrências · visão agregada') + '</div></div>' +
      (sel ? badge(sel.nivel === 'alto' ? 'furto' : sel.nivel === 'medio' ? 'alerta' : 'ativa', true) : '') + '</div>' +
      '<div class="mapcard__stats">' +
      '<div class="mapcard__stat"><b>' + (sel ? sel.ocorrencias : total) + '</b><span>ocorrências</span></div>' +
      '<div class="mapcard__stat"><b>' + (sel ? sel.marcas : D.marcas.length) + '</b><span>marcas</span></div>' +
      '<div class="mapcard__stat"><b>' + abertas + '</b><span>em aberto</span></div>' +
      '</div></div>';

    const legend = '<div class="map__legend"><span><i style="background:var(--vermelho)"></i>Alta</span>' +
      '<span><i style="background:var(--laranja)"></i>Média</span>' +
      '<span><i style="background:var(--verde-600)"></i>Baixa</span></div>';

    const mapa = '<div class="mapwrap">' +
      '<svg class="map" viewBox="0 0 320 320" role="img" aria-label="Mapa de ocorrências do RS">' +
      '<defs><pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">' +
      '<path d="M32 0H0v32" fill="none" stroke="rgba(11,59,39,.08)" stroke-width="1"/></pattern></defs>' +
      '<rect width="320" height="320" fill="url(#grid)"/>' +
      '<path d="M62 54c34-18 92-16 124 2s64 34 74 78-14 84-44 108-84 26-116 8S30 196 34 152s0-80 28-98z" ' +
      'fill="rgba(31,127,80,.10)" stroke="rgba(11,59,39,.25)" stroke-width="1.4" stroke-dasharray="5 4"/>' +
      pins + '</svg>' +
      '<div class="map__label">' + icon('pin') + ' Ocorrências por região</div>' +
      legend +
      '</div>';

    return '<div class="view">' + appbar('Mapa de ocorrências', { right: '<button class="iconbtn" data-act="fullscreen" aria-label="Expandir">' + icon('map') + '</button>' }) +
      '<div class="pad-t">' + mapa + '</div>' +
      '<div class="pad pad-t">' + card + '</div>' +
      '<div class="pad pad-t"><div class="note note--info">' + icon('shield') +
      '<div><b>Localização protegida.</b> O mapa mostra apenas manchas por região, nunca a localização exata da propriedade.</div></div></div>' +
      '<div class="sect"><h2>Ocorrências recentes</h2><button class="more" data-go="pol-ocorrencias">Ver todas ' + icon('chev') + '</button></div>' +
      '<div class="list">' + D.ocorrencias.slice(0, 5).map(V.ocorrenciaRow).join('') + '</div>' +
      '<p class="tiny muted center pad-t pad-b">Dados agregados e fictícios para demonstração.</p>' +
      '</div>';
  };

  /* ------------------------------- QR ------------------------------- */
  V.qr = function (s) {
    const m = marcaDe(s.params.id);
    return '<div class="view">' + appbar('QR Code de consulta', { back: true }) +
      '<div class="pad pad-t"><div class="qrbox">' +
      '<div class="markbox markbox--sm">' + mark(m.mark) + '</div>' +
      '<b>' + esc(m.nome) + '</b>' +
      '<small class="tiny muted">' + esc(m.mun) + ' · ' + m.uf + '</small>' +
      '<div style="width:186px;height:186px">' + qr('marcasegura:' + m.code, 186) + '</div>' +
      '<span class="qrbox__code">' + m.code + '</span>' +
      '<small class="tiny muted center">Aponte a câmera para abrir o cadastro público desta marca.</small>' +
      '</div></div>' +
      '<div class="pad pad-t"><div class="note note--gold">' + icon('shield') +
      '<div>O QR leva à <b>consulta pública</b>: marca, município e situação. Nunca expõe dados pessoais.</div></div></div>' +
      '<div class="pad pad-t"><div class="btn-row">' +
      '<button class="btn btn--dark" data-act="baixar-qr">' + icon('download') + ' Baixar</button>' +
      '<button class="btn btn--ghost" data-act="compartilhar">' + icon('copy') + ' Copiar link</button>' +
      '</div></div>' +
      '<p class="tiny muted center pad-t pad-b">QR ilustrativo gerado pelo protótipo.</p>' +
      '</div>';
  };

  /* ------------------------------ SOBRE ------------------------------ */
  V.sobre = function () {
    const passo = (n, t, d) => '<div class="row"><span class="markbox markbox--sm">' + n + '</span>' +
      '<span class="row__main"><b>' + t + '</b><small>' + d + '</small></span></div>';
    const tl = (t, d, cls) => '<div class="tl ' + (cls || '') + '"><b>' + t + '</b><span>' + d + '</span></div>';

    return '<div class="view">' + appbar('Sobre o projeto', { back: true }) +
      '<div class="hero">' +
      '<div class="hero__bull">' + bull() + '</div>' +
      '<div class="hero__brand"><span class="minibull">' + bull() + '</span><span>MARCA SEGURA</span></div>' +
      '<h2>Identificação e proteção do rebanho.</h2>' +
      '<p>Um cadastro estadual de marcas de gado que aproxima produtores, população e autoridades.</p>' +
      '</div>' +

      '<div class="sect"><h2>Como funciona</h2></div>' +
      '<div class="list">' +
      passo('1', 'Fotografe a marca', 'A câmera lê o desenho do animal.') +
      passo('2', 'A IA compara', 'Busca por semelhança no cadastro estadual.') +
      passo('3', 'Veja a situação', 'Cadastro, município e alerta de roubo.') +
      passo('4', 'Comunique', 'Contato protegido e ocorrência às autoridades.') +
      '</div>' +

      '<div class="sect"><h2>Para quem é</h2></div>' +
      '<div class="list">' +
      '<div class="row"><span class="markbox markbox--sm">' + icon('user') + '</span><span class="row__main"><b>População</b><small>Consulta a marca e comunica suspeitas com segurança.</small></span></div>' +
      '<div class="row"><span class="markbox markbox--sm">' + icon('cattle') + '</span><span class="row__main"><b>Produtor rural</b><small>Cadastra marcas, rebanho e registra roubos.</small></span></div>' +
      '<div class="row"><span class="markbox markbox--sm">' + icon('shield') + '</span><span class="row__main"><b>Polícia e autoridades</b><small>Acesso ampliado, sempre auditado.</small></span></div>' +
      '</div>' +

      '<div class="pad pad-t"><div class="note note--info">' + icon('lock') +
      '<div><b>Privacidade por padrão (LGPD).</b> O público vê marca, município e situação. O contato é protegido; o acesso ampliado é restrito e registrado.</div></div></div>' +

      '<div class="sect"><h2>Roadmap</h2></div>' +
      '<div class="pad"><div class="timeline">' +
      tl('Etapa 1 · Básico', 'Cadastro de marcas, consulta manual e QR Code.', 'is-on') +
      tl('Etapa 2 · Inteligência artificial', 'Identificação por foto e busca por semelhança.', 'is-on') +
      tl('Etapa 3 · Integração', 'Autoridades, boletins de ocorrência e mapa estadual.') +
      '</div></div>' +

      '<div class="pad pad-t"><div class="card card--pad stack center">' +
      '<div style="width:64px;height:64px;color:var(--verde-800);margin:0 auto">' + bull() + '</div>' +
      '<b>MARCA SEGURA</b><p class="tiny muted">Seu gado identificado. O campo mais seguro.</p>' +
      '<span class="demo-note">Protótipo ilustrativo</span></div></div>' +
      '<p class="tiny muted center pad-t pad-b">Android · iPhone · Desktop — versão de demonstração.</p>' +
      '</div>';
  };

  window.VIEWS = V;
})();
