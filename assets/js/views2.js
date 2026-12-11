/* ============================================================
   MARCA SEGURA — views2.js (produtor · autoridades · admin)
   ============================================================ */
(function () {
  'use strict';
  const U = window.MS;
  const esc = U.esc, icon = U.icon, mark = U.markSVG, badge = U.statusBadge,
    appbar = U.appbar, qr = U.qr, num = U.num;
  const D = window.DATA;
  const V = window.VIEWS;
  const dono = (id) => D.marcas.find((m) => m.id === id) || D.marcas[0];
  const MINHAS = ['MS-0417', 'MS-0961'];

  const kv = (k, v) => '<div class="kv"><span class="kv__k">' + k + '</span><span class="kv__v">' + v + '</span></div>';

  /* --------------------------- PAINEL PRODUTOR --------------------------- */
  V.prod = function (s) {
    const minhas = D.marcas.filter((m) => MINHAS.indexOf(m.id) >= 0);
    const total = minhas.reduce((a, m) => a + m.rebanho, 0);
    const occ = D.ocorrencias.filter((o) => MINHAS.indexOf(o.marcaId) >= 0);

    return '<div class="view">' +
      appbar('Painel do produtor', {
        right: '<button class="iconbtn" data-act="notif" aria-label="Avisos">' + icon('bell') + '</button>'
      }) +
      '<div class="pad pad-t"><div class="card card--pad" style="background:linear-gradient(150deg,#12553A,#0B3B27);color:#F6F2E6;border:0">' +
      '<div class="flex between"><div><p class="tiny" style="color:#BCD3C5">Boa tarde, João</p>' +
      '<b style="font-family:var(--font-display);font-size:19px">Fazenda Boa Vista</b></div>' +
      '<span class="badge badge--gold">' + icon('cattle') + ' Produtor</span></div>' +
      '<p class="tiny pad-t" style="color:#BCD3C5">2 marcas ativas · ' + num(total) + ' cabeças sob sua responsabilidade.</p>' +
      '</div></div>' +

      '<div class="kpis pad-t">' +
      '<div class="kpi"><div class="kpi__n">' + minhas.length + '</div><div class="kpi__l">marcas cadastradas</div></div>' +
      '<div class="kpi"><div class="kpi__n">' + num(total) + '</div><div class="kpi__l">animais no rebanho</div></div>' +
      '<div class="kpi kpi--gold"><div class="kpi__n">1</div><div class="kpi__l">consulta recebida</div></div>' +
      '<div class="kpi kpi--alert"><div class="kpi__n">' + occ.length + '</div><div class="kpi__l">ocorrências</div></div>' +
      '</div>' +

      '<div class="sect"><h2>Minhas marcas</h2><button class="more" data-go="cadastro">Nova marca</button></div>' +
      '<div class="list">' + minhas.map((m) => V.marcaRow(m)).join('') + '</div>' +

      '<div class="sect"><h2>Ações rápidas</h2></div>' +
      '<div class="tiles">' +
      '<button class="tile" data-go="cadastro"><span class="tile__ic">' + icon('plus') + '</span><b>Cadastrar marca</b><small>Desenho, foto e dados</small></button>' +
      '<button class="tile" data-go="rebanho"><span class="tile__ic">' + icon('cattle') + '</span><b>Meu rebanho</b><small>Lotes e categorias</small></button>' +
      '<button class="tile tile--alert" data-go="denunciar"><span class="tile__ic">' + icon('alert') + '</span><b>Registrar roubo</b><small>Alerta às autoridades</small></button>' +
      '<button class="tile" data-go="prod-ocorrencias"><span class="tile__ic">' + icon('clock') + '</span><b>Minhas ocorrências</b><small>Acompanhar status</small></button>' +
      '</div>' +

      '<div class="sect"><h2>Avisos</h2></div>' +
      '<div class="list">' + D.alertas.slice(0, 2).map((a) =>
        '<div class="row"><span class="markbox markbox--sm markbox--warn">' + icon('bell') + '</span>' +
        '<span class="row__main"><b>' + esc(a.titulo) + '</b><small>' + icon('pin') + ' ' + esc(a.mun) + ' · ' + esc(a.quando) + '</small></span></div>').join('') +
      '</div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo · dados fictícios.</p>' +
      '</div>';
  };

  /* ---------------------------- REBANHO ---------------------------- */
  V.rebanho = function () {
    const lotes = [
      ['MS-0417', 'Vacas de cria', 420, '3–9 anos'],
      ['MS-0417', 'Terneiros 2026', 500, '0–12 meses'],
      ['MS-0417', 'Novilhas', 280, '1–3 anos'],
      ['MS-0417', 'Touros', 40, '3–7 anos'],
      ['MS-0961', 'Engorda', 640, '1–4 anos']
    ];
    const total = lotes.reduce((a, l) => a + l[2], 0);
    const linhas = lotes.map((l) => {
      const m = dono(l[0]);
      return '<div class="row"><span class="markbox markbox--sm">' + mark(m.mark) + '</span>' +
        '<span class="row__main"><b>' + l[1] + '</b><small>' + esc(m.nome) + ' · ' + l[3] + '</small></span>' +
        '<span class="badge badge--neutral">' + num(l[2]) + ' cab.</span></div>';
    }).join('');

    return '<div class="view">' + appbar('Meu rebanho', { back: true, right: '<button class="iconbtn" data-go="cadastro" aria-label="Nova marca">' + icon('plus') + '</button>' }) +
      '<div class="kpis pad-t">' +
      '<div class="kpi"><div class="kpi__n">' + num(total) + '</div><div class="kpi__l">cabeças registradas</div></div>' +
      '<div class="kpi"><div class="kpi__n">5</div><div class="kpi__l">lotes ativos</div></div>' +
      '<div class="kpi kpi--gold"><div class="kpi__n">2</div><div class="kpi__l">marcas vinculadas</div></div>' +
      '<div class="kpi"><div class="kpi__n">100%</div><div class="kpi__l">rastreabilidade</div></div>' +
      '</div>' +
      '<div class="sect"><h2>Lotes por marca</h2><span class="tiny muted">atualizado hoje</span></div>' +
      '<div class="list">' + linhas + '</div>' +
      '<div class="pad pad-t"><div class="note note--gold">' + icon('shield') +
      '<div>O rebanho é privado. Na consulta pública aparecem apenas a marca e a situação sanitária.</div></div></div>' +
      '<div class="pad pad-t"><button class="btn btn--dark" data-go="cadastro">' + icon('plus') + ' Adicionar lote a uma marca</button></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo · dados fictícios.</p>' +
      '</div>';
  };

  /* ------------------------ OCORRÊNCIAS DO PRODUTOR ------------------------ */
  V['prod-ocorrencias'] = function () {
    const occ = D.ocorrencias.filter((o) => MINHAS.indexOf(o.marcaId) >= 0);
    const lista = occ.length ? occ.map(V.ocorrenciaRow).join('')
      : '<div class="empty">' + icon('shield-check') + '<b>Nenhuma ocorrência</b><small>Suas marcas estão sem registros.</small></div>';
    return '<div class="view">' + appbar('Minhas ocorrências', { back: true }) +
      '<div class="pad"><div class="note note--info">' + icon('clock') +
      '<div>Acompanhe aqui as comunicações feitas por você e por terceiros sobre suas marcas.</div></div></div>' +
      '<div class="sect"><h2>Registros</h2><span class="tiny muted">' + occ.length + ' no total</span></div>' +
      '<div class="list">' + lista + '</div>' +
      '<div class="pad pad-t"><button class="btn btn--danger" data-go="denunciar">' + icon('alert') + ' Comunicar novo roubo / furto</button></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo.</p>' +
      '</div>';
  };

  /* ---------------------------- PAINEL POLÍCIA ---------------------------- */
  V.pol = function () {
    const abertas = D.ocorrencias.filter((o) => o.status !== 'resolvida');
    const roubos = D.ocorrencias.filter((o) => o.tipo === 'roubo' || o.tipo === 'furto');
    return '<div class="view">' +
      appbar('Autoridades', { right: '<span class="badge badge--info">' + icon('shield-check') + ' Auditado</span>' }) +
      '<div class="pad pad-t"><div class="card card--pad" style="background:linear-gradient(150deg,#12553A,#0B3B27);color:#F6F2E6;border:0">' +
      '<div class="flex between"><div><p class="tiny" style="color:#BCD3C5">Brigada Militar · 4º Batalhão</p>' +
      '<b style="font-family:var(--font-display);font-size:19px">Central de consultas</b></div>' +
      '<span class="badge badge--gold">' + icon('shield') + ' Acesso ampliado</span></div>' +
      '<p class="tiny pad-t" style="color:#BCD3C5">Toda consulta é registrada com agente, matrícula e finalidade.</p>' +
      '</div></div>' +

      '<div class="kpis pad-t">' +
      '<div class="kpi kpi--alert"><div class="kpi__n">' + abertas.length + '</div><div class="kpi__l">ocorrências em aberto</div></div>' +
      '<div class="kpi"><div class="kpi__n">' + D.marcas.length + '</div><div class="kpi__l">marcas monitoradas</div></div>' +
      '<div class="kpi kpi--gold"><div class="kpi__n">27</div><div class="kpi__l">consultas hoje</div></div>' +
      '<div class="kpi"><div class="kpi__n">' + roubos.length + '</div><div class="kpi__l">roubos/furtos</div></div>' +
      '</div>' +

      '<div class="sect"><h2>Ocorrências prioritárias</h2><button class="more" data-go="pol-ocorrencias">Todas ' + icon('chev') + '</button></div>' +
      '<div class="list">' + abertas.slice(0, 4).map(V.ocorrenciaRow).join('') + '</div>' +

      '<div class="sect"><h2>Ações</h2></div>' +
      '<div class="tiles">' +
      '<button class="tile" data-go="pol-ocorrencias"><span class="tile__ic">' + icon('alert') + '</span><b>Ocorrências</b><small>Filtrar e investigar</small></button>' +
      '<button class="tile tile--gold" data-go="pol-auditoria"><span class="tile__ic">' + icon('history') + '</span><b>Auditoria</b><small>Trilha de acessos</small></button>' +
      '<button class="tile" data-go="scan"><span class="tile__ic">' + icon('camera') + '</span><b>Consultar por foto</b><small>Identificar no campo</small></button>' +
      '<button class="tile" data-go="mapa"><span class="tile__ic">' + icon('map') + '</span><b>Mapa</b><small>Manchas de ocorrência</small></button>' +
      '</div>' +

      '<div class="sect"><h2>Últimos acessos</h2><button class="more" data-go="pol-auditoria">Ver trilha ' + icon('chev') + '</button></div>' +
      '<div class="list">' + D.auditoria.slice(0, 2).map(auditRow).join('') + '</div>' +
      '<p class="tiny muted center pad-t pad-b">Acesso restrito e auditado · dados fictícios.</p>' +
      '</div>';
  };

  function auditRow(a) {
    return '<div class="audit__row"><b>' + esc(a.acao) + ' · ' + esc(a.marca) + '</b>' +
      '<span class="when">' + esc(a.quando) + '</span>' +
      '<small>' + icon('user') + ' ' + esc(a.agente) + ' · ' + esc(a.matricula) + ' · ' + esc(a.finalidade) + '</small></div>';
  }

  /* ------------------------- OCORRÊNCIAS POLÍCIA ------------------------- */
  V['pol-ocorrencias'] = function () {
    return '<div class="view">' + appbar('Ocorrências', { back: true, right: '<button class="iconbtn" data-act="filtro-occ" aria-label="Filtrar">' + icon('filter') + '</button>' }) +
      '<div class="pad"><div class="note note--alert">' + icon('alert') +
      '<div>' + D.ocorrencias.filter((o) => o.status !== 'resolvida').length + ' ocorrências em aberto. Priorize gravidade alta e animais com marca comunicada.</div></div></div>' +
      '<div class="sect"><h2>Todas as ocorrências</h2><span class="tiny muted">' + D.ocorrencias.length + ' registros</span></div>' +
      '<div class="list">' + D.ocorrencias.map((o) => {
        const m = dono(o.marcaId);
        const cls = o.gravidade === 'alta' ? 'bad' : o.gravidade === 'media' ? 'warn' : 'neutral';
        return '<div class="card card--pad" style="margin:0 0 10px">' +
          '<div class="queue__head"><span class="markbox markbox--sm">' + mark(m.mark) + '</span>' +
          '<div class="row__main"><b>' + esc(o.protocolo) + ' · ' + esc(m.nome) + '</b>' +
          '<small class="tiny muted">' + esc(o.mun) + ' · ' + esc(o.data) + ' · ' + o.qtd + ' animais</small></div>' +
          '<span class="badge badge--' + cls + '"><i class="dot"></i>' + o.gravidade + '</span></div>' +
          '<p class="tiny muted pad-t">' + esc(o.descricao) + '</p>' +
          '<div class="flex between pad-t"><span class="tiny muted">BO: ' + esc(o.bo) + '</span>' +
          '<button class="btn btn--xs btn--ghost" data-go="pol-marca" data-id="' + m.id + '">Ver marca</button></div>' +
          '</div>';
      }).join('') + '</div>' +
      '<p class="tiny muted center pad-t pad-b">Dados fictícios para demonstração.</p>' +
      '</div>';
  };

  /* ---------------------------- MARCA (POLÍCIA) ---------------------------- */
  V['pol-marca'] = function (s) {
    return V.marca(Object.assign({}, s, { role: 'policia' }));
  };

  /* ----------------------------- AUDITORIA ----------------------------- */
  V['pol-auditoria'] = function () {
    return '<div class="view">' + appbar('Trilha de auditoria', { back: true }) +
      '<div class="pad"><div class="note note--info">' + icon('history') +
      '<div><b>Registro imutável.</b> Cada consulta ampliada guarda agente, matrícula, marca, finalidade e horário.</div></div></div>' +
      '<div class="sect"><h2>Últimos acessos</h2><span class="tiny muted">' + D.auditoria.length + ' registros</span></div>' +
      '<div class="pad-t"><div class="audit stack">' + D.auditoria.map(auditRow).join('') + '</div></div>' +
      '<div class="pad pad-t"><button class="btn btn--ghost" data-act="exportar-auditoria">' + icon('download') + ' Exportar relatório</button></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo · LGPD by design.</p>' +
      '</div>';
  };

  /* ------------------------------ ADMIN ------------------------------ */
  V.admin = function (s) {
    const pend = s.pendencias || D.pendencias;
    return '<div class="view">' +
      appbar('Administração', { right: '<span class="badge badge--gold">' + icon('clipboard') + ' Validador</span>' }) +
      '<div class="kpis pad-t">' +
      '<div class="kpi kpi--gold"><div class="kpi__n">' + pend.length + '</div><div class="kpi__l">aguardando análise</div></div>' +
      '<div class="kpi"><div class="kpi__n">2</div><div class="kpi__l">aprovados hoje</div></div>' +
      '<div class="kpi"><div class="kpi__n">1</div><div class="kpi__l">recusado hoje</div></div>' +
      '<div class="kpi"><div class="kpi__n">' + D.marcas.length + '</div><div class="kpi__l">marcas ativas</div></div>' +
      '</div>' +
      '<div class="sect"><h2>Fila de cadastros</h2><button class="more" data-go="admin-pend">Ver fila ' + icon('chev') + '</button></div>' +
      '<div class="list">' + pend.slice(0, 2).map((p) => queueCard(p)).join('') + '</div>' +
      '<div class="sect"><h2>Governança</h2></div>' +
      '<div class="list">' +
      '<button class="row row--btn" data-go="pol-auditoria"><span class="markbox markbox--sm">' + icon('history') + '</span><span class="row__main"><b>Trilha de auditoria</b><small>Acessos ampliados e validações</small></span>' + icon('chev', 'row__chev') + '</button>' +
      '<button class="row row--btn" data-go="mapa"><span class="markbox markbox--sm">' + icon('map') + '</span><span class="row__main"><b>Mapa de ocorrências</b><small>Visão agregada por região</small></span>' + icon('chev', 'row__chev') + '</button>' +
      '</div>' +
      '<div class="pad pad-t"><div class="note note--gold">' + icon('shield') +
      '<div>Cadastros só entram no ar após conferência de documento e vínculo com a marca.</div></div></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo.</p>' +
      '</div>';
  };

  function queueCard(p) {
    return '<div class="queue__card">' +
      '<div class="queue__head"><span class="markbox markbox--sm">' + mark(p.mark) + '</span>' +
      '<div class="row__main"><b>' + esc(p.nome) + '</b>' +
      '<small class="tiny muted">' + esc(p.prop) + ' · ' + esc(p.mun) + '</small></div>' +
      '<span class="badge badge--warn">' + esc(p.tipo) + '</span></div>' +
      '<div class="stack">' +
      kv('Protocolo', '<b>' + esc(p.protocolo) + '</b>') +
      kv('Enviado', esc(p.enviado)) +
      kv('Documentos', p.docs + ' arquivo(s)') +
      '</div>' +
      '<div class="btn-row"><button class="btn btn--sm btn--dark" data-act="aprovar" data-id="' + p.id + '">' + icon('check') + ' Aprovar</button>' +
      '<button class="btn btn--sm btn--ghost" data-act="recusar" data-id="' + p.id + '">' + icon('x') + ' Recusar</button></div>' +
      '</div>';
  }

  V['admin-pend'] = function (s) {
    const pend = s.pendencias || D.pendencias;
    return '<div class="view">' + appbar('Pendências', { back: true, right: '<button class="iconbtn" data-go="admin" aria-label="Painel">' + icon('clipboard') + '</button>' }) +
      '<div class="pad"><div class="note note--gold">' + icon('clock') +
      '<div>' + pend.length + ' cadastro(s) aguardando validação. Aprovar publica a marca no cadastro estadual.</div></div></div>' +
      '<div class="sect"><h2>Fila de análise</h2></div>' +
      '<div class="pad">' + (pend.length ? pend.map(queueCard).join('<div class="gap8"></div>') :
        '<div class="empty">' + icon('shield-check') + '<b>Fila vazia</b><small>Nenhum cadastro pendente.</small></div>') + '</div>' +
      '<div class="pad pad-t"><div class="note note--info">' + icon('shield') +
      '<div>Cada decisão fica registrada na trilha de auditoria com o agente responsável.</div></div></div>' +
      '<p class="tiny muted center pad-t pad-b">Protótipo ilustrativo.</p>' +
      '</div>';
  };

  /* --------------------------- CADASTRO OK --------------------------- */
  V['cadastro-ok'] = function (s) {
    return '<div class="view">' + appbar('Cadastro enviado', { back: true }) +
      '<div class="success"><div class="success__orb">' + icon('shield-check') + '</div>' +
      '<h2>Cadastro em análise</h2>' +
      '<p>Recebemos o desenho, os documentos e os dados do rebanho. A administração valida o vínculo antes de publicar a marca.</p>' +
      '<div class="protocol">' + esc(s.protocolo || 'MS-2026-0142') + '</div>' +
      '<div class="note note--info pad-t">' + icon('clock') +
      '<div>Prazo estimado: <b>2 dias úteis</b>. Você será avisado quando a marca estiver ativa.</div></div>' +
      '<div class="btn-row pad-t"><button class="btn btn--dark" data-go="prod">Ir para o painel</button>' +
      '<button class="btn btn--ghost" data-go="cadastro">Cadastrar outra</button></div>' +
      '</div></div>';
  };

  /* ----------------------------- WIZARD ----------------------------- */
  const PASSOS = ['Desenho', 'Propriedade', 'Contato', 'Rebanho'];

  V.cadastro = function (s) {
    const f = s.formulario || {};
    const step = s.wizard || 1;
    const stepper = '<div class="steps">' + PASSOS.map((p, i) =>
      '<div class="steps__i ' + (i + 1 < step ? 'is-done' : i + 1 === step ? 'is-now' : '') + '"><i></i></div>').join('') + '</div>' +
      '<p class="tiny muted pad-t center">Passo ' + step + ' de 4 · ' + PASSOS[step - 1] + '</p>';

    const MARKLABEL = { jb: 'JB (letras)', coroa: 'Coroa', ferradura: 'Ferradura', sete: 'Sete', lua: 'Lua', triangulo: 'Triângulo', s: 'S', estrela: 'Estrela', ancora: 'Âncora' };
    const marcasOpts = Object.keys(D.marks).map((k) =>
      '<option value="' + k + '"' + (f.mark === k ? ' selected' : '') + '>' + (MARKLABEL[k] || k) + '</option>').join('');
    const ufs = ['RS'].map((u) => '<option>' + u + '</option>').join('');

    let corpo = '';
    if (step === 1) {
      corpo = '<div class="form-stack">' +
        '<div class="drop">' + '<div class="markbox markbox--md" style="margin:0 auto">' + mark(f.mark || 'jb') + '</div>' +
        '<b>Foto ou desenho da marca</b><small>Fotografe o ferro, a marca a fogo ou envie o desenho</small></div>' +
        '<div class="field"><label>Desenho da marca</label><select class="input" id="c-mark">' + marcasOpts + '</select></div>' +
        '<div class="field"><label>Nome da propriedade <span class="req">*</span></label><input class="input" id="c-nome" value="' + esc(f.nome || '') + '" placeholder="Ex.: Fazenda Boa Vista"></div>' +
        '<div class="field"><label>Código de registro (opcional)</label><input class="input" id="c-reg" value="' + esc(f.reg || '') + '" placeholder="Gerado pela administração"></div>' +
        '</div>';
    } else if (step === 2) {
      const muns = D.municipios.map((m) => '<option' + (f.mun === m ? ' selected' : '') + '>' + esc(m) + '</option>').join('');
      corpo = '<div class="form-stack">' +
        '<div class="field"><label>Fazenda / estabelecimento <span class="req">*</span></label><input class="input" id="c-nome" value="' + esc(f.nome || '') + '"></div>' +
        '<div class="grid2"><div class="field"><label>Município <span class="req">*</span></label><select class="input" id="c-mun">' + muns + '</select></div>' +
        '<div class="field"><label>UF</label><select class="input" id="c-uf">' + ufs + '</select></div></div>' +
        '<div class="field"><label>Área (hectares)</label><input class="input" id="c-ha" type="number" min="0" value="' + esc(f.hectares || '') + '" placeholder="Ex.: 2100"></div>' +
        '<div class="field"><label>Inscrição estadual</label><input class="input" id="c-ie" value="' + esc(f.inscricao || '') + '" placeholder="IE 000/0000000"></div>' +
        '<div class="note note--gold">' + icon('pin') + '<div>O município aparece na consulta pública. O endereço exato nunca é exibido.</div></div>' +
        '</div>';
    } else if (step === 3) {
      corpo = '<div class="form-stack">' +
        '<div class="field"><label>Proprietário / responsável <span class="req">*</span></label><input class="input" id="c-prop" value="' + esc(f.prop || '') + '" placeholder="Nome completo"></div>' +
        '<div class="field"><label>Telefone</label><input class="input" id="c-tel" value="' + esc(f.tel || '') + '" placeholder="(55) 99999-0000"></div>' +
        '<div class="field"><label>E-mail</label><input class="input" id="c-email" type="email" value="' + esc(f.email || '') + '" placeholder="contato@fazenda.com.br"></div>' +
        '<div class="field"><label>CPF / CNPJ <span class="req">*</span></label><input class="input" id="c-doc" value="' + esc(f.doc || '') + '" placeholder="000.000.000-00"><small class="tiny muted">Restrito à administração e às autoridades.</small></div>' +
        '<div class="drop"><span class="drop__ic">' + icon('file') + '</span><b>Anexar documento</b><small>RG, CPF ou contrato de posse · PDF/JPG</small></div>' +
        '<div class="note note--info">' + icon('lock') + '<div>Dados pessoais são protegidos pela LGPD. O público vê apenas as iniciais.</div></div>' +
        '</div>';
    } else {
      const sistemas = ['Cria', 'Engorda', 'Cria e engorda', 'Ciclo completo'].map((x) =>
        '<option' + (f.sistema === x ? ' selected' : '') + '>' + x + '</option>').join('');
      corpo = '<div class="form-stack">' +
        '<div class="field"><label>Rebanho (cabeças) <span class="req">*</span></label><input class="input" id="c-rebanho" type="number" min="0" value="' + esc(f.rebanho || '') + '" placeholder="Ex.: 1240"></div>' +
        '<div class="field"><label>Raças</label><input class="input" id="c-racas" value="' + esc(f.racas || '') + '" placeholder="Hereford · Angus"></div>' +
        '<div class="field"><label>Sistema de produção</label><select class="input" id="c-sistema">' + sistemas + '</select></div>' +
        '<div class="card card--pad stack">' +
        kv('Propriedade', esc(f.nome || '—')) +
        kv('Município', esc(f.mun || '—') + ' · RS') +
        kv('Proprietário', esc(f.prop || '—')) +
        kv('Marca', f.mark || 'jb') +
        '</div>' +
        '<label class="check"><input type="checkbox" id="c-termo" checked><span>Declaro que as informações são verdadeiras e autorizo a validação.</span></label>' +
        '<button class="btn btn--primary" data-act="wz-finish">' + icon('shield-check') + ' Enviar para validação</button>' +
        '</div>';
    }

    return '<div class="view">' +
      appbar('Cadastrar marca', { back: true, right: '<span class="badge badge--neutral">' + step + '/4</span>' }) +
      stepper +
      '<div class="pad pad-t">' + corpo + '</div>' +
      '<div class="pad pad-t"><div class="btn-row">' +
      (step > 1 ? '<button class="btn btn--ghost" data-act="wz-prev">Voltar</button>' : '<button class="btn btn--quiet" data-go="prod">Cancelar</button>') +
      (step < 4 ? '<button class="btn btn--dark" data-act="wz-next">Continuar</button>' : '') +
      '</div></div>' +
      '<p class="tiny muted center pad-t pad-b">Passo ' + step + ' · protótipo ilustrativo.</p>' +
      '</div>';
  };
})();
