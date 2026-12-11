# MARCA SEGURA — protótipo visual

**▶ Demo online: https://dudubarcella-wk-spc.github.io/marca-segura/**

**Identificação e proteção do rebanho.**
Protótipo navegável de interface (front-end estático, sem backend) para cadastro e consulta de marcas de gado, com identificação por fotografia, alertas de roubo/furto e acesso diferenciado por perfil.

> Todos os dados são fictícios. A identificação por imagem é **indício de correspondência, nunca prova de propriedade**.

## Como abrir

```bash
cd marca-segura
python3 -m http.server 8080
# abra http://localhost:8080
```

Também funciona abrindo `index.html` diretamente no navegador (Chrome/Edge). Validado em Microsoft Edge headless 1440×1400; layout responsivo até telas estreitas.

## Perfis

Troque o perfil no menu lateral esquerdo. A navegação e as permissões mudam conforme o perfil:

| Perfil | O que vê |
|---|---|
| **População** | Consulta por foto ou busca, marca + município + situação, contato protegido, denúncia de animal suspeito |
| **Produtor rural** | Painel, cadastro de marca em 4 passos, rebanho por lote, ocorrências das próprias marcas |
| **Polícia / autoridades** | Consulta ampliada (proprietário, telefone, e-mail, CPF mascarado), ocorrências prioritárias, trilha de auditoria |
| **Administração** | Fila de validação de cadastros, aprovar/recusar, governança |

## Telas

- `home` — Início com identidade da marca, CTA de consulta e 4 serviços
- `scan` — Câmera em tela cheia; o botão de disparo executa a leitura simulada (4 etapas animadas)
- `resultado` — Melhor correspondência (92%) + alternativas (74% / 61%), com aviso de indício
- `marca` — Ficha da marca; contato protegido (público) ou completo e auditado (polícia/produtor)
- `busca` — Busca textual + filtro por situação, sem recarregar a tela
- `denunciar` — Comunicar roubo/furto ou animal suspeito, com protocolo gerado
- `mapa` — Mapa agregado por região (pins clicáveis, sem localização exata)
- `qr` — QR Code de consulta pública por cadastro
- `prod`, `cadastro`, `rebanho`, `prod-ocorrencias` — área do produtor
- `pol`, `pol-ocorrencias`, `pol-marca`, `pol-auditoria` — área das autoridades
- `admin`, `admin-pend` — validação de cadastros
- `sobre` — como funciona, LGPD, roadmap em 3 etapas

Rotas com deep link por hash: `index.html#marca/MS-0417`, `#mapa`, `#pol-auditoria`, etc.

## Estrutura

```
marca-segura/
├── index.html            # shell do desktop + moldura do celular
└── assets/
    ├── css/styles.css    # design system (verde/dourado/areia), componentes e responsivo
    └── js/
        ├── data.js       # dados fictícios + gerador de QR determinístico
        ├── util.js       # ícones SVG, touro, badges, appbar, sheet, toast
        ├── views.js      # telas públicas (home, scan, resultado, marca, busca, denunciar, mapa, qr, sobre)
        ├── views2.js     # telas de produtor, polícia e administração
        └── app.js        # estado, rotas, tema, interações
```

Sem dependências, sem build. Fontes Fraunces + Inter via Google Fonts (com fallback de sistema).

## Interações implementadas

- Troca de perfil com navegação contextual
- Consulta por foto com overlay de leitura e transição para o resultado
- Busca instantânea por nome/fazenda/município/código + chips de situação
- Ficha da marca com contato protegido em bottom sheet
- Denúncia com abas (roubo/furto × animal suspeito), validação de campos e protocolo
- Mapa com seleção de região (dados agregados)
- Cadastro em wizard de 4 passos preservando os campos digitados
- Aprovar/recusar cadastros na fila do administrador (com feedback)
- Navegação por hash, botão voltar e histórico do navegador

## Design

Verde profundo (`#05170F`–`#1F7F50`), dourado (`#C9A227`) e areia (`#FDFBF6`); tipografia serifada nos títulos (Fraunces) e Inter na interface. Símbolo: cabeça de touro branca sobre verde — “Seu gado identificado. O campo mais seguro.”

## Limites do protótipo

- Nenhuma chamada de rede: fotos, IA, geolocalização e QR são simulados
- Sem persistência: recarregar a página restaura os dados de exemplo
- CPF/CNPJ sempre mascarado, inclusive no perfil policial (na versão real, acesso auditado)
- Mapa é um esquema do RS, sem tiles reais
