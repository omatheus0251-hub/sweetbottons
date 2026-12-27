# Sweet Bottons 💗

Site de loja de **bottons personalizados** com visual kawaii: papel quadriculado rosa, tipografia "bolha" com contorno branco, cadernos espirais, adesivos e bottons brilhantes.

🔗 **Site publicado:** https://omatheus0251-hub.github.io/sweetbottons/

## ✨ O que tem no site

Cada parte é uma **aba/página própria**, com a aba ativa destacada no menu:

| Página | Conteúdo |
|---|---|
| `index.html` | Início: hero com bottons, faixa animada, atalhos para as abas e depoimentos |
| `bottons.html` | Catálogo com 8 bottons, filtro por categoria e botão de adicionar à sacola |
| `personalize.html` | Caderno com os 4 passinhos + configurador (tamanho, quantidade, estimativa e envio pelo WhatsApp) |
| `onde-usar.html` | "Onde usar seu botton?" — mochilas, bolsas, roupas e mais |
| `duvidas.html` | Perguntas frequentes em acordeão + cartão de contato |

### Funcionalidades
- **Sacola lateral** compartilhada entre todas as abas (persistida em `localStorage`), com quantidades, total e finalização via WhatsApp.
- **Fundo interativo** em `<canvas>`: corações, estrelas e brilhos que fogem do cursor, reagem ao toque e explodem em mini-bursts ao clicar nos botões.
- **Animações nos botões**: brilho deslizante, hover com mola, "jelly" ao clicar, ícones que giram, pulso do WhatsApp, badge que pula, entre outras.
- **Configurador de pedido personalizado** que monta a mensagem e a estimativa de preço automaticamente.
- Totalmente responsivo (testado em 1440px e 390px) e com suporte a `prefers-reduced-motion`.

## 📁 Estrutura

```
sweetbottons/
├── index.html
├── bottons.html
├── personalize.html
├── onde-usar.html
├── duvidas.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

Sem build e sem dependências: é só abrir `index.html` no navegador. As fontes (Baloo 2, Nunito e Pacifico) vêm do Google Fonts.

## ⚙️ Personalizando

- **Número do WhatsApp:** troque a constante `WHATSAPP` no início de `js/app.js` (formato `55` + DDD + número, só dígitos).
- **Produtos, preços e categorias:** edite a lista `PRODUCTS` em `js/app.js`.
- **Cores e fontes:** os tokens ficam no `:root` de `css/style.css`.
- **Textos:** direto nos arquivos HTML de cada aba.

## 🚀 Publicar no GitHub Pages

1. Crie um repositório chamado `sweetbottons` e envie estes arquivos para a branch `main`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, escolha **Deploy from a branch** → branch `main` → pasta `/ (root)` → **Save**.
4. Em alguns minutos o site fica disponível em `https://omatheus0251-hub.github.io/sweetbottons/`.

## 📝 Observações

- As ilustrações dos bottons são feitas em CSS/SVG/emoji (sem imagens externas), inspiradas nas artes de referência da marca.
- Os depoimentos e textos são exemplos e podem ser trocados pelos reais.
