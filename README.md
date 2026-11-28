# M2 Soluções com IA

Landing page estática para divulgação de serviços de criação de sites, bots, automações, integrações e sistemas com inteligência artificial.

## Como rodar localmente

Você pode abrir o arquivo `index.html` diretamente no navegador.

Se preferir testar com servidor local, rode a partir da pasta do projeto:

```powershell
python -m http.server 4173
```

Depois acesse:

```text
http://localhost:4173
```

## Onde editar contatos e links

Os dados principais ficam no topo de `script.js`:

```js
const SITE_CONFIG = {
  WHATSAPP_NUMBER: "+5521997224987",
  EMAIL: "contato@m2solucoes.online",
  NOME_EMPRESA: "M2 Soluções com IA",
  WHATSAPP_MESSAGE: "Olá! Quero uma solução com IA para meu negócio.",
};
```

Altere o telefone, o e-mail e a mensagem inicial do WhatsApp nesse arquivo. Ao trocar o telefone ou o e-mail, atualize também os links de `index.html`, usados quando o JavaScript está desativado.

## Onde editar textos

O conteúdo da landing fica em `index.html`, organizado por seções:

- Header
- Hero
- Serviços
- Como funciona
- Exemplos de soluções
- FAQ
- Contato
- Footer

## Onde editar imagens e marca

Os assets ficam em:

- `assets/brand/logo-mark-header.png`
- `assets/brand/logo-header-horizontal.png`
- `assets/brand/logo-footer-horizontal.png`
- `assets/brand/logo-horizontal.svg`
- `assets/brand/logo-horizontal.png`
- `assets/brand/logo-square.svg`
- `assets/brand/logo-square.png`
- `assets/brand/social-preview.png`
- `assets/brand/favicon.svg`
- `assets/brand/favicon.png`
- `assets/brand/favicon-96.png`
- `assets/brand/whatsapp-icon.svg`
- `assets/brand/whatsapp-icon.png`
- `favicon.ico`
- `favicon.png`
- `apple-touch-icon.png`
- `assets/images/m2-hero.webp` e `assets/images/m2-hero-640.webp`, imagens de abertura para telas maiores e celulares
- `assets/brand/logo-mark-home.webp`, versão leve do símbolo da marca na página inicial

O arquivo `assets/brand/logo-mark-header.png` é a fonte principal do padrão atual da marca. Os demais arquivos são derivados exportados para header/footer, redes sociais, favicon, Apple touch icon, compatibilidade e composições visuais.

## Estrutura

```text
.
├── index.html
├── home.css
├── styles.css        # Estilos usados pela página /avaliar/
├── script.js
├── README.md
├── assets/
│   ├── brand/
│   ├── fonts/
│   └── images/
└── tools/
    └── export-assets.js
```

## Reexportar imagens da marca

O projeto final não precisa de build. O script abaixo é apenas utilitário para gerar os derivados a partir de `assets/brand/logo-mark-header.png`, caso você altere a marca.

Ele recria os SVGs derivados, PNGs, favicons, `favicon.ico`, imagem social, ícone customizado do WhatsApp e atualiza a arte de abertura anterior (`hero-ai-automation.png`). Requer o pacote `sharp` disponível no ambiente Node. Se necessário:

```powershell
npm install --save-dev sharp
```

Depois rode:

```powershell
node tools/export-assets.js
```
