# Sweet Bottons 💗

Site de loja de **bottons personalizados** com direção visual de **caderno de colecionadora / clube de bottons**: visual kawaii-editorial em papel pontilhado, tinta ameixa, rosa, manteiga, lilás, menta e céu, contornos grossos, sombras duras, fitas washi e bottons ilustrados à mão em SVG.

🔗 **Site publicado:** https://omatheus0251-hub.github.io/sweetbottons/

## ✨ O que tem no site

Cada parte é uma **página própria**, com a aba ativa destacada no menu e no menu móvel:

| Página | Conteúdo |
|---|---|
| `index.html` | Início: hero com quadro de bottons, faixa animada, prateleira de coleções, teaser do estúdio, lookbook resumido, depoimentos e chamada final |
| `bottons.html` | Catálogo com **12 bottons ilustrados** (animais, doces, flores, espaço), filtro por categoria com contagem, deep-link `?cat=` e botão de adicionar à sacola |
| `personalize.html` | **Estúdio de criação**: prévia ao vivo, tamanhos 32/44/58 mm, upload da sua arte com prévia local, zoom e acabamento brilhante/fosco, quantidade de 1 a 200, estimativa automática e envio pelo WhatsApp |
| `onde-usar.html` | **Lookbook interativo**: mochila, jaqueta, bolsa e presente, com dicas de quantos bottons usar, onde prender e cuidados |
| `duvidas.html` | **Central de ajuda** com 10 perguntas em acordeão, busca por assunto (ignora acentos) e cartão de contato no WhatsApp |

### Funcionalidades
- **Sacola lateral** compartilhada entre todas as páginas (persistida em `localStorage`), com quantidades, remoção, total e finalização via WhatsApp com a mensagem do pedido já montada.
- **Estúdio de criação** com simulação fiel do botton: o arquivo enviado é validado (PNG, JPG, WEBP ou SVG até 10 MB) e exibido só no seu navegador — o envio do arquivo original é combinado no WhatsApp.
- **Lookbook interativo** com abas acessíveis (papéis `tab`/`tabpanel`, setas do teclado) e cenas ilustradas em SVG.
- **Busca no FAQ** em tempo real, com normalização de acentos e contagem de resultados.
- **Fundo interativo** em `<canvas>`: corações, estrelas e brilhos que fogem do cursor, reagem ao toque e explodem em mini-bursts ao clicar nos botões.
- **Animações e microinterações** em botões, pins e cartões, com revelação ao rolar e respeito a `prefers-reduced-motion`.
- **Acessibilidade**: HTML semântico, `aria-*`, foco visível, fechamento com `Esc`, armadilha de foco na sacola e menu móvel.
- **Responsivo** de 320px a telas largas (testado em 320, 360, 375, 390, 768, 1024, 1280 e 1440px).

## 📁 Estrutura

```
sweetbottons/
├── index.html
├── bottons.html
├── personalize.html
├── onde-usar.html
├── duvidas.html
├── assets/
│   └── favicon.svg
├── css/
│   ├── style.css      (tokens, reset, componentes globais, header, footer, sacola, toast)
│   └── pages.css      (seções e páginas: hero, prateleira, catálogo, estúdio, lookbook, FAQ)
└── js/
    ├── data.js        (número do WhatsApp, catálogo, ilustrações SVG, cenas, helpers)
    └── app.js         (sacola, catálogo, estúdio, lookbook, FAQ, menu, canvas, animações)
```

Sem build e sem dependências: é só abrir `index.html` no navegador. As fontes (Bagel Fat One, DM Sans, Caveat, Baloo 2 e Pacifico) vêm do Google Fonts.

## ⚙️ Personalizando

- **Número do WhatsApp:** troque a constante `WHATSAPP` no início de `js/data.js` (formato `55` + DDD + número, só dígitos). ⚠️ O valor atual é um **placeholder** (`5511999999999`).
- **Produtos, preços, categorias e ilustrações:** edite `PRODUCTS`, `CATEGORIES`, `PIN_ART` e `SCENES` em `js/data.js`.
- **Tamanhos e preços do personalizado:** atributos `data-price` dos radios de tamanho em `personalize.html` (32 mm R$ 3, 44 mm R$ 4, 58 mm R$ 5) e regras no `js/app.js`.
- **Cores e fontes:** os tokens ficam no `:root` de `css/style.css`.
- **Textos:** direto nos arquivos HTML de cada página.
- **Cache:** CSS e JS são referenciados com `?v=N`; ao publicar mudanças, aumente o número nas cinco páginas para forçar a atualização no navegador dos visitantes.

## 🚀 Publicar no GitHub Pages

1. Crie um repositório chamado `sweetbottons` e envie estes arquivos para a branch `main`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch** → branch `main` → pasta `/ (root)` → **Save**.
4. Em alguns minutos o site fica disponível em `https://omatheus0251-hub.github.io/sweetbottons/`.

## 📝 Observações

- Todas as ilustrações dos bottons são SVG autoral embutido pelo JavaScript — sem imagens externas.
- O pedido é sempre finalizado pelo WhatsApp: a equipe confirma a arte enviada, o frete e o pagamento (Pix ou link) na conversa.
- No personalizado, a arte é enviada pelo cliente (não há criação de arte por descrição no site).
- Preços, prazos (2 a 4 dias úteis) e condições do FAQ são exemplos iniciais e podem ser ajustados pelos textos das páginas.
- Os depoimentos e nomes de clientes são ilustrativos e podem ser trocados pelos reais.
