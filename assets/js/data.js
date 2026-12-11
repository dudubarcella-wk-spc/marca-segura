window.DATA = {
  marcas: [
    { id:'MS-0417', code:'MS-0417', nome:'Fazenda Boa Vista', prop:'João Batista Ferreira', propMask:'J. B. F.',
      mun:'Alegrete', uf:'RS', status:'ativa', mark:'jb', reg:'RS-0417/2021', ano:2021, rebanho:1240,
      racas:'Hereford · Angus', sistema:'Cria e engorda', tel:'(55) 99612-4471', email:'contato@boavista.agr.br',
      doc:'***.447.120-**', inscricao:'IE 081/0045671', hectares:2100, atualizado:'12/11/2026' },
    { id:'MS-1182', code:'MS-1182', nome:'Fazenda Três Capões', prop:'Maria Elisa Cardoso', propMask:'M. E. C.',
      mun:'Santa Maria', uf:'RS', status:'ativa', mark:'coroa', reg:'RS-1182/2019', ano:2019, rebanho:860,
      racas:'Braford · Hereford', sistema:'Cria', tel:'(55) 99744-2038', email:'trescapoes@agro.rs',
      doc:'***.118.902-**', inscricao:'IE 072/0031182', hectares:1450, atualizado:'03/11/2026' },
    { id:'MS-0733', code:'MS-0733', nome:'Estância do Sul', prop:'Antônio Prado Neto', propMask:'A. P. N.',
      mun:'Bagé', uf:'RS', status:'alerta', mark:'ferradura', reg:'RS-0733/2018', ano:2018, rebanho:1580,
      racas:'Angus · Charolês', sistema:'Ciclo completo', tel:'(53) 99821-6650', email:'estanciadosul@agr.br',
      doc:'***.733.415-**', inscricao:'IE 064/0007338', hectares:3200, atualizado:'02/12/2026' },
    { id:'MS-0961', code:'MS-0961', nome:'Rancho Alegre', prop:'Cleber Machado', propMask:'C. M.',
      mun:'Uruguaiana', uf:'RS', status:'ativa', mark:'sete', reg:'RS-0961/2022', ano:2022, rebanho:640,
      racas:'Hereford', sistema:'Engorda', tel:'(55) 99603-7742', email:'rancho.alegre@agro.rs',
      doc:'***.961.207-**', inscricao:'IE 091/0040961', hectares:980, atualizado:'27/10/2026' },
    { id:'MS-0325', code:'MS-0325', nome:'Estância Velha', prop:'Nara Bittencourt', propMask:'N. B.',
      mun:'São Borja', uf:'RS', status:'verif', mark:'lua', reg:'RS-0325/2020', ano:2020, rebanho:410,
      racas:'Brangus', sistema:'Cria', tel:'(55) 99715-3394', email:'estanciavelha@agr.br',
      doc:'***.325.608-**', inscricao:'IE 088/0020325', hectares:760, atualizado:'05/12/2026' },
    { id:'MS-1508', code:'MS-1508', nome:'Fazenda Cerro Azul', prop:'Rodrigo Teixeira', propMask:'R. T.',
      mun:'Dom Pedrito', uf:'RS', status:'ativa', mark:'triangulo', reg:'RS-1508/2023', ano:2023, rebanho:1930,
      racas:'Angus · Hereford', sistema:'Cria e engorda', tel:'(53) 99887-1120', email:'cerroazul@agr.br',
      doc:'***.508.771-**', inscricao:'IE 066/0051508', hectares:2750, atualizado:'19/11/2026' },
    { id:'MS-0644', code:'MS-0644', nome:'Fazenda São Miguel', prop:'Ivone Pereira', propMask:'I. P.',
      mun:'Rosário do Sul', uf:'RS', status:'furto', mark:'s', reg:'RS-0644/2017', ano:2017, rebanho:720,
      racas:'Charolês · Angus', sistema:'Ciclo completo', tel:'(55) 99656-8803', email:'saomiguel@agro.rs',
      doc:'***.644.392-**', inscricao:'IE 059/0010644', hectares:1680, atualizado:'06/12/2026' },
    { id:'MS-1287', code:'MS-1287', nome:'Estância da Serra', prop:'Paulo Siqueira', propMask:'P. S.',
      mun:'Vacaria', uf:'RS', status:'ativa', mark:'estrela', reg:'RS-1287/2015', ano:2015, rebanho:2650,
      racas:'Hereford · Braford', sistema:'Cria e engorda', tel:'(54) 99732-4417', email:'estanciaserra@agr.br',
      doc:'***.287.150-**', inscricao:'IE 043/0031287', hectares:4100, atualizado:'22/11/2026' },
    { id:'MS-0219', code:'MS-0219', nome:'Fazenda Passo Novo', prop:'Leda Hoffmann', propMask:'L. H.',
      mun:'Passo Fundo', uf:'RS', status:'ativa', mark:'ancora', reg:'RS-0219/2021', ano:2021, rebanho:1120,
      racas:'Angus', sistema:'Engorda', tel:'(54) 99618-2290', email:'passonovo@agro.rs',
      doc:'***.219.884-**', inscricao:'IE 038/0020219', hectares:1520, atualizado:'30/10/2026' }
  ],

  marks: {
    jb:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 30 H98"/><path d="M46 30 V84 Q46 100 32 100 Q22 100 18 92"/>' +
      '<path d="M68 30 V100 M68 30 H86 Q100 30 100 47 Q100 64 86 64 H68 M86 64 Q102 64 102 82 Q102 100 86 100 H68"/></g>',
    coroa:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M22 46 L34 84 H86 L98 46 L76 66 L60 34 L44 66 Z"/><path d="M28 98 H92"/></g>',
    ferradura:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M34 96 V60 Q34 26 60 26 Q86 26 86 60 V96"/>' +
      '<circle cx="34" cy="98" r="7"/><circle cx="86" cy="98" r="7"/></g>',
    sete:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M30 30 H90 L52 100"/><path d="M26 72 H82"/></g>',
    lua:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M76 24 Q30 34 30 60 Q30 86 76 96 Q46 82 46 60 Q46 38 76 24 Z"/>' +
      '<path d="M62 52 V72 M52 62 H72"/></g>',
    triangulo:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M60 24 L98 88 H22 Z"/><path d="M40 88 Q60 110 80 88"/></g>',
    s:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M84 34 Q74 24 60 24 Q38 24 38 42 Q38 58 60 60 Q82 62 82 80 Q82 98 60 98 Q44 98 34 88"/>' +
      '<path d="M28 106 H92"/></g>',
    estrela:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M60 20 L71 48 L102 50 L78 69 L86 100 L60 82 L34 100 L42 69 L18 50 L49 48 Z"/></g>',
    ancora:
      '<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="60" cy="24" r="10"/><path d="M60 34 V96"/><path d="M40 50 H80"/>' +
      '<path d="M26 68 Q26 100 60 100 Q94 100 94 68"/></g>'
  },

  ocorrencias: [
    { id:'OC-2026-0142', protocolo:'MS-2026-0142', marcaId:'MS-0733', tipo:'roubo', qtd:42,
      data:'02/12/2026', mun:'Bagé', bo:'BO 4471/2026', status:'aberta', gravidade:'alta',
      descricao:'Arrombamento de mangueiro na invernada sul durante a madrugada. Rastros de gado levam até a divisa com o município vizinho.' },
    { id:'OC-2026-0138', protocolo:'MS-2026-0138', marcaId:'MS-0644', tipo:'furto', qtd:28,
      data:'05/12/2026', mun:'Rosário do Sul', bo:'BO 4498/2026', status:'verificacao', gravidade:'alta',
      descricao:'Animais carregados em caminhão boiadeiro sem guia de trânsito. Placas do veículo parcialmente cobertas por lama.' },
    { id:'OC-2026-0131', protocolo:'MS-2026-0131', marcaId:'MS-0325', tipo:'suspeita', qtd:12,
      data:'28/11/2026', mun:'São Borja', bo:'BO 4460/2026', status:'verificacao', gravidade:'media',
      descricao:'Divergência entre o número de cabeças declaradas e o contorno de marca apresentado no evento de vacinação.' },
    { id:'OC-2026-0125', protocolo:'MS-2026-0125', marcaId:'MS-0733', tipo:'suspeita', qtd:6,
      data:'18/11/2026', mun:'Bagé', bo:'BO 4427/2026', status:'aberta', gravidade:'baixa',
      descricao:'Denúncia anônima sobre sinal de marca semelhante em animais de terceiros na feira local.' },
    { id:'OC-2026-0145', protocolo:'MS-2026-0145', marcaId:'MS-0219', tipo:'furto', qtd:15,
      data:'08/12/2026', mun:'Passo Fundo', bo:'BO 4512/2026', status:'aberta', gravidade:'media',
      descricao:'Sumiço de novilhas de um piquete de recria. Cerca lateral encontrada rompida em dois pontos.' },
    { id:'OC-2026-0129', protocolo:'MS-2026-0129', marcaId:'MS-1287', tipo:'suspeita', qtd:9,
      data:'24/11/2026', mun:'Vacaria', bo:'BO 4451/2026', status:'resolvida', gravidade:'baixa',
      descricao:'Animal encontrado fora da propriedade foi devolvido após conferência da marca e do brinco.' },
    { id:'OC-2026-0133', protocolo:'MS-2026-0133', marcaId:'MS-1508', tipo:'roubo', qtd:31,
      data:'30/11/2026', mun:'Dom Pedrito', bo:'BO 4468/2026', status:'aberta', gravidade:'alta',
      descricao:'Porteira de acesso à estrada tombada. Sinais de carga recente no barro junto ao curral.' },
    { id:'OC-2026-0140', protocolo:'MS-2026-0140', marcaId:'MS-0417', tipo:'furto', qtd:8,
      data:'06/12/2026', mun:'Alegrete', bo:'BO 4503/2026', status:'resolvida', gravidade:'media',
      descricao:'Ocorrência de abigeato registrada e posteriormente resolvida com a recuperação dos animais na região.' },
    { id:'OC-2026-0122', protocolo:'MS-2026-0122', marcaId:'MS-1182', tipo:'suspeita', qtd:4,
      data:'21/11/2026', mun:'Santa Maria', bo:'BO 4440/2026', status:'verificacao', gravidade:'baixa',
      descricao:'Solicitação de vistoria em lote de compra por possível inconsistência no registro da marca original.' }
  ],

  auditoria: [
    { id:'AD-5101', quando:'08/12 14:22', agente:'Sgt. R. Almeida', matricula:'BM-44812',
      acao:'Consulta de ficha completa', marca:'MS-0733', finalidade:'Investigação de furto — BO 4471/2026' },
    { id:'AD-5102', quando:'08/12 11:07', agente:'Cb. M. Nunes', matricula:'BM-33205',
      acao:'Registro de apreensão', marca:'MS-0644', finalidade:'Apreensão de 28 cabeças sem guia de trânsito' },
    { id:'AD-5103', quando:'07/12 16:41', agente:'Sd. L. Ferreira', matricula:'BM-51977',
      acao:'Validação de cadastro', marca:'MS-0325', finalidade:'Confirmação de titularidade em processo administrativo' },
    { id:'AD-5104', quando:'07/12 09:15', agente:'Sgt. R. Almeida', matricula:'BM-44812',
      acao:'Exportação de relatório', marca:'—', finalidade:'Relatório mensal de ocorrências da região sul' },
    { id:'AD-5105', quando:'06/12 18:30', agente:'Ten. C. Vasques', matricula:'BM-21044',
      acao:'Consulta de ficha completa', marca:'MS-1508', finalidade:'Verificação de denúncia de abigeato em Dom Pedrito' },
    { id:'AD-5106', quando:'05/12 13:52', agente:'Cb. M. Nunes', matricula:'BM-33205',
      acao:'Registro de apreensão', marca:'MS-0219', finalidade:'Recolhimento cautelar de animais em área de conflito' },
    { id:'AD-5107', quando:'03/12 10:28', agente:'Sd. L. Ferreira', matricula:'BM-51977',
      acao:'Validação de cadastro', marca:'MS-1287', finalidade:'Atualização de dados do responsável técnico' },
    { id:'AD-5108', quando:'02/12 07:44', agente:'Ten. C. Vasques', matricula:'BM-21044',
      acao:'Exportação de relatório', marca:'—', finalidade:'Subsídio a inquérito — BO 4471/2026' }
  ],

  pendencias: [
    { id:'CAD-8841', protocolo:'MS-CAD-8841', nome:'Fazenda Santa Rita', prop:'Darci Fontana',
      mun:'Cachoeira do Sul', tipo:'Nova marca', enviado:'08/12/2026', mark:'coroa', docs:3 },
    { id:'CAD-8836', protocolo:'MS-CAD-8836', nome:'Estância Bela Vista', prop:'Sérgio Lemos',
      mun:'Santana do Livramento', tipo:'Transferência', enviado:'07/12/2026', mark:'estrela', docs:2 },
    { id:'CAD-8829', protocolo:'MS-CAD-8829', nome:'Fazenda Dois Irmãos', prop:'Rosane Klein',
      mun:'Porto Alegre', tipo:'Revisão de cadastro', enviado:'05/12/2026', mark:'jb', docs:4 }
  ],

  regioes: [
    { id:'uruguaiana', nome:'Uruguaiana', x:72, y:150, ocorrencias:4, marcas:387, nivel:'medio' },
    { id:'saoborja', nome:'São Borja', x:96, y:86, ocorrencias:2, marcas:241, nivel:'baixo' },
    { id:'alegrete', nome:'Alegrete', x:108, y:178, ocorrencias:6, marcas:412, nivel:'alto' },
    { id:'rosariosul', nome:'Rosário do Sul', x:138, y:196, ocorrencias:5, marcas:298, nivel:'alto' },
    { id:'santamaria', nome:'Santa Maria', x:162, y:164, ocorrencias:3, marcas:356, nivel:'medio' },
    { id:'dompedrito', nome:'Dom Pedrito', x:146, y:236, ocorrencias:4, marcas:334, nivel:'alto' },
    { id:'bage', nome:'Bagé', x:160, y:262, ocorrencias:7, marcas:445, nivel:'alto' },
    { id:'vacaria', nome:'Vacaria', x:216, y:86, ocorrencias:1, marcas:519, nivel:'baixo' },
    { id:'passofundo', nome:'Passo Fundo', x:204, y:118, ocorrencias:3, marcas:362, nivel:'medio' },
    { id:'portoalegre', nome:'Porto Alegre', x:218, y:206, ocorrencias:2, marcas:208, nivel:'baixo' }
  ],

  alertas: [
    { id:'AL-2201', titulo:'Furto registrado em Bagé', mun:'Bagé', quando:'há 2 h', nivel:'alto' },
    { id:'AL-2198', titulo:'Marca comunicada como roubada', mun:'Rosário do Sul', quando:'há 5 h', nivel:'alto' },
    { id:'AL-2194', titulo:'Cadastro em verificação pendente', mun:'São Borja', quando:'ontem', nivel:'medio' },
    { id:'AL-2190', titulo:'Nova ocorrência de suspeita', mun:'Passo Fundo', quando:'há 2 dias', nivel:'medio' }
  ],

  municipios: ['Alegrete', 'Bagé', 'Dom Pedrito', 'Passo Fundo', 'Porto Alegre', 'Rosário do Sul',
    'Santa Maria', 'São Borja', 'Uruguaiana', 'Vacaria', 'Cachoeira do Sul', 'Santana do Livramento'],

  qrSVG: function (seed, size) {
    size = size || 25;
    var s = String(seed == null ? 'MS' : seed);
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    function rnd() {
      h ^= h << 13; h >>>= 0;
      h ^= h >>> 17;
      h ^= h << 5; h >>>= 0;
      return h / 4294967296;
    }
    var unit = 100 / size;
    var pad = unit * 0.06;
    var out = [];
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var inFinder =
          (x < 8 && y < 8) ||
          (x >= size - 8 && y < 8) ||
          (x < 8 && y >= size - 8);
        if (inFinder) continue;
        if (rnd() < 0.45) {
          out.push('<rect x="' + (x * unit + pad).toFixed(2) + '" y="' + (y * unit + pad).toFixed(2) +
            '" width="' + (unit - pad * 2).toFixed(2) + '" height="' + (unit - pad * 2).toFixed(2) + '"/>');
        }
      }
    }
    function finder(ox, oy) {
      return '<rect x="' + (ox * unit) + '" y="' + (oy * unit) + '" width="' + (7 * unit) + '" height="' + (7 * unit) + '"/>' +
        '<rect x="' + (ox * unit + unit) + '" y="' + (oy * unit + unit) + '" width="' + (5 * unit) + '" height="' + (5 * unit) + '" fill="#fff"/>' +
        '<rect x="' + (ox * unit + 2 * unit) + '" y="' + (oy * unit + 2 * unit) + '" width="' + (3 * unit) + '" height="' + (3 * unit) + '" fill="currentColor"/>';
    }
    return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="100" height="100" fill="#fff"/>' +
      '<g fill="currentColor">' +
      out.join('') +
      finder(0.5, 0.5) + finder(size - 7.5, 0.5) + finder(0.5, size - 7.5) +
      '</g></svg>';
  }
};
