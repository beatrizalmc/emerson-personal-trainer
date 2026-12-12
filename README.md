<div align="center">

<img src="src/assets/brand/logo-completo-escuro.svg" alt="Emerson Personal Trainer" width="220">

# Emerson Personal Trainer — landing page

Site profissional de um personal trainer real de Pirapozinho/SP, feito para converter visitantes em conversas no WhatsApp.

**Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Vitest · Playwright · Cloudflare Workers**

</div>

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Decisões técnicas](#decisões-técnicas)
- [Funcionalidades](#funcionalidades)
- [Estrutura de pastas](#estrutura-de-pastas)
- [Como rodar](#como-rodar)
- [Publicação no Cloudflare](#publicação-no-cloudflare)
- [Como atualizar o conteúdo](#como-atualizar-o-conteúdo)
- [Identidade visual](#identidade-visual)
- [Testes e qualidade](#testes-e-qualidade)
- [Acessibilidade, SEO, desempenho e privacidade](#acessibilidade-seo-desempenho-e-privacidade)
- [Antes de publicar](#antes-de-publicar)
- [Próximos passos](#próximos-passos)

## Sobre o projeto

Landing page de um cliente real: Emerson, profissional de Educação Física formado pela Unesp, com 6 anos de experiência em academia (4 deles como personal trainer). Ele faz atendimento presencial em Pirapozinho/SP e consultoria on-line.

**Objetivo de negócio:** apresentar o profissional, explicar os serviços e o método e levar o visitante a uma conversa no WhatsApp, já com uma mensagem pronta que diz o que ele procura. A maior parte do público chega pelo Instagram, no celular, então o projeto foi pensado primeiro para telas pequenas (_mobile-first_).

**Princípio editorial:** nenhuma informação inventada. Não há números de alunos, avaliações, preços ou depoimentos fictícios. O que ainda não foi confirmado fica marcado no código e nunca aparece como fato no site publicado (veja [Antes de publicar](#antes-de-publicar)).

## Decisões técnicas

| Decisão                                                  | Por quê                                                                                                                                                                                                                                                    |
| -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Next.js com exportação estática** (`output: "export"`) | O HTML de todas as páginas é gerado no build: bom para SEO e pré-visualização de links, carregamento rápido e hospedagem gratuita em CDN, sem servidor. No futuro, um painel administrativo pode usar os recursos de servidor do Next.js no mesmo projeto. |
| **Server Components por padrão**                         | As seções rodam só no build e não enviam JavaScript. Só são Client Components (`"use client"`) o header (rolagem e menu), o botão flutuante e o observador de animações.                                                                                   |
| **TypeScript**                                           | Tipos nos dados (serviços, FAQ, depoimentos) evitam erros ao editar conteúdo; por exemplo, um depoimento sem `autorizado: true` não compila.                                                                                                               |
| **Tailwind CSS v4**                                      | Os tokens do design system ficam no próprio CSS (`@theme`) e viram classes (`bg-ink`, `text-action`...).                                                                                                                                                   |
| **Sem bibliotecas de UI, animação ou ícones**            | O accordion usa `<details>` nativo, o menu usa `<dialog>` nativo e as animações usam CSS + `IntersectionObserver`. São menos dependências e menos JavaScript, e a acessibilidade vem do próprio navegador.                                                 |
| **Otimização própria de imagens**                        | A exportação estática não otimiza imagens sob demanda. O script `scripts/optimize-images.mjs` (com `sharp`) gera AVIF/WebP em vários tamanhos com hash no nome, e o componente `<Picture />` monta o `srcset`.                                             |
| **Fontes hospedadas no próprio site**                    | Archivo (variável) e JetBrains Mono, via `next/font/local`. Não dependem do Google Fonts e não expõem o visitante a terceiros.                                                                                                                             |
| **Cloudflare (Workers, arquivos estáticos)**             | O plano gratuito permite uso comercial; o plano gratuito (Hobby) da Vercel é restrito a uso pessoal e não comercial.                                                                                                                                       |

## Funcionalidades

- Landing page com hero, objetivos, sobre, atendimento (dois serviços principais e dois avulsos), método em etapas, histórias de alunos (aparece só com conteúdo autorizado), perguntas frequentes e chamada final.
- **WhatsApp com mensagem por origem:** cada botão abre a conversa com um texto diferente (presencial, consultoria, corrida, avaliação...), gerado por uma função testada.
- Header fixo que ganha fundo ao rolar, menu mobile acessível e botão flutuante do WhatsApp só no celular (some no topo e perto do rodapé).
- **Conteúdo centralizado** em `src/config` e `src/data`: trocar texto, telefone ou foto não exige mexer em componentes.
- **Selos de revisão:** em desenvolvimento, textos não validados aparecem com o selo `REVISAR` e informações faltantes com `PENDENTE`. No site publicado, os selos somem e o que está pendente fica oculto.
- SEO completo: metadados, Open Graph, sitemap, robots, dados estruturados (Schema.org) e SEO local.
- Política de privacidade (LGPD), página 404 e cabeçalhos de segurança.
- Integração contínua no GitHub Actions (lint, tipos, formatação, testes e build).

## Estrutura de pastas

```text
emerson-personal-trainer/
├── .github/workflows/ci.yml     # integração contínua
├── wrangler.jsonc               # configuração do Cloudflare
├── public/
│   └── _headers                 # cabeçalhos de segurança e cache (Cloudflare)
├── scripts/
│   ├── optimize-images.mjs      # gera AVIF/WebP + manifesto (roda sozinho)
│   └── generate-placeholders.mjs# recria as fotos provisórias
├── src/
│   ├── app/                     # rotas (App Router)
│   │   ├── layout.tsx           # <html>, fontes, metadados, header e rodapé
│   │   ├── page.tsx             # página inicial (ordem das seções + JSON-LD)
│   │   ├── politica-de-privacidade/page.tsx
│   │   ├── not-found.tsx        # página 404
│   │   ├── sitemap.ts · robots.ts
│   │   ├── icon.svg · apple-icon.png · opengraph-image.png
│   │   ├── fonts.ts             # fontes locais
│   │   └── globals.css          # design system (tokens) e estilos base
│   ├── assets/
│   │   ├── brand/               # logo em SVG
│   │   ├── fonts/               # arquivos de fonte + licenças OFL
│   │   └── images/              # FOTOS DO SITE (troque aqui)
│   ├── components/
│   │   ├── layout/              # Header, Footer, FloatingWhatsApp
│   │   ├── sections/            # uma seção da página por arquivo
│   │   └── ui/                  # botões, ícones, <Picture>, cabeçalho de seção...
│   ├── config/
│   │   ├── site.ts              # nome, contatos, cidade, formação, CREF
│   │   ├── whatsapp.ts          # mensagens prontas do WhatsApp
│   │   └── images.ts            # fotos e textos alternativos
│   ├── data/                    # conteúdo: objetivos, serviços, método, FAQ, depoimentos...
│   ├── lib/                     # lógica pura: whatsapp, visibilidade, schema, relatório
│   └── types/
└── tests/
    ├── unit/                    # Vitest + Testing Library
    └── e2e/                     # Playwright + axe-core
```

## Como rodar

**Pré-requisitos:** [Node.js 22](https://nodejs.org/) ou superior e Git.

```bash
git clone https://github.com/<seu-usuario>/emerson-personal-trainer.git
cd emerson-personal-trainer
npm install          # também gera as imagens otimizadas
npm run dev          # http://localhost:3000 (com selos REVISAR/PENDENTE)
```

| Comando                                                 | O que faz                                                        |
| ------------------------------------------------------- | ---------------------------------------------------------------- |
| `npm run dev`                                           | Servidor de desenvolvimento                                      |
| `npm run build`                                         | Gera o site estático na pasta `out/`                             |
| `npm run preview`                                       | Serve a pasta `out/` em http://localhost:4173 (como em produção) |
| `npm run lint` · `npm run typecheck` · `npm run format` | Qualidade de código                                              |
| `npm test`                                              | Testes unitários e de componentes                                |
| `npm run test:e2e`                                      | Testes de ponta a ponta no site construído                       |
| `npm run check:content`                                 | Lista textos a revisar, pendências e fotos provisórias           |
| `npm run validate`                                      | Tudo acima em sequência                                          |

## Publicação no Cloudflare

O site é estático, então a hospedagem é gratuita: no plano Free do Cloudflare, os arquivos estáticos são servidos sem custo.

### 1. Enviar o código para o GitHub

1. Crie um repositório **público** em [github.com/new](https://github.com/new) chamado `emerson-personal-trainer`, sem README.
2. Na pasta do projeto:

   ```bash
   git init -b main
   git add .
   git commit -m "feat: landing page Emerson Personal Trainer"
   git remote add origin https://github.com/<seu-usuario>/emerson-personal-trainer.git
   git push -u origin main
   ```

### 2. Criar o projeto no Cloudflare

O Cloudflare publica o site como um **Worker só de arquivos estáticos** (sem código de servidor). A configuração está em `wrangler.jsonc`: o Worker entrega a pasta `out/` e aplica o `_headers`.

1. Crie uma conta gratuita em [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up).
2. No painel, abra **Workers & Pages** → **Create application** → **Import a repository** (ou _Connect to Git_), autorize o Cloudflare no GitHub e escolha o repositório.
3. Configure:

   | Campo          | Valor                                                       |
   | -------------- | ----------------------------------------------------------- |
   | Project name   | `emerson-personal`, **igual** ao `name` em `wrangler.jsonc` |
   | Build command  | `npm run build`                                             |
   | Deploy command | `npx wrangler deploy`                                       |
   | Root directory | deixe em branco (raiz do repositório)                       |

4. Em **Variables** (variáveis de build), adicione:

   | Nome                   | Valor                                                                             |
   | ---------------------- | --------------------------------------------------------------------------------- |
   | `NODE_VERSION`         | `22`                                                                              |
   | `NEXT_PUBLIC_SITE_URL` | o endereço final do site, ex.: `https://emerson-personal.<sua-conta>.workers.dev` |

5. Clique em **Deploy**. O endereço aparece em **Settings → Domains & Routes**.

> Se você escolher outro nome de projeto, mude também o `name` em `wrangler.jsonc`: os dois precisam ser iguais.

**Testar como no Cloudflare, na sua máquina:** `npm run build && npx wrangler dev` (abre em http://localhost:8787, já com a página 404 e os cabeçalhos de segurança).

### 3. Atualizações

Cada `git push` na branch `main` publica uma nova versão automaticamente. Outras branches ganham um endereço de pré-visualização próprio, útil para mostrar uma mudança ao Emerson antes de publicar.

> Depois do primeiro deploy, confira se `NEXT_PUBLIC_SITE_URL` é exatamente o endereço do site e faça um novo deploy se precisar, para que canonical, sitemap e Open Graph usem o endereço certo.

**Domínio próprio (opcional):** em **Custom domains**, aponte um domínio (ex.: `emersonpersonal.com.br`, comprado no Registro.br) e atualize `NEXT_PUBLIC_SITE_URL`. O certificado HTTPS é emitido sem custo.

## Como atualizar o conteúdo

Todo o conteúdo editável fica em `src/config/` e `src/data/`. Depois de editar, rode `npm run dev` para conferir e faça `git push` para publicar.

### WhatsApp e contatos

`src/config/site.ts` → `contact`. O número fica **só ali**, no formato internacional, apenas dígitos:

```ts
whatsapp: "5518996633295",        // 55 + DDD + número
whatsappDisplay: "(18) 99663-3295", // como aparece no rodapé
instagram: "emerson_personaltrainer",
```

As mensagens prontas ficam em `src/config/whatsapp.ts`. Para criar uma origem nova, adicione uma chave e use `<WhatsAppButton topic="nova-chave">`. O TypeScript avisa se a chave não existir. Um número inválido faz o build falhar, em vez de publicar um link quebrado.

### Fotos

1. Coloque a foto em `src/assets/images/` com o **mesmo nome** da provisória (`hero.jpg`, `sobre.jpg`, `presencial.jpg`, `online.jpg`). Pode ser JPG, PNG ou WebP, com pelo menos 2000 px no lado maior.
2. Em `src/config/images.ts`, ajuste o `alt` (descrição para leitores de tela) e mude `placeholder` para `false`.
3. Pronto: o build gera as versões AVIF/WebP. Para ver na hora em desenvolvimento, reinicie o `npm run dev`.

Proporções: `hero` e `sobre` na vertical (4:5), `presencial` e `online` na horizontal (16:9). O enquadramento usa `object-cover`, então mantenha o rosto perto do centro.

### Serviços, objetivos, método e FAQ

- Serviços: `src/data/atendimento.ts`
- Objetivos (áreas de atuação): `src/data/objetivos.ts`
- Método: `src/data/metodo.ts`
- Sobre e princípios: `src/data/sobre.ts`
- Perguntas frequentes: `src/data/faq.ts` (alimentam também os dados estruturados do Google)

Cada item tem um `status`:

| Status       | No desenvolvimento | No site publicado |
| ------------ | ------------------ | ----------------- |
| `"aprovado"` | normal             | aparece           |
| `"revisar"`  | selo **REVISAR**   | aparece           |
| `"pendente"` | selo **PENDENTE**  | **oculto**        |

Depois que o Emerson validar um texto, mude o `status` dele para `"aprovado"`.

### Depoimentos e resultados

Em `src/data/historias.ts` há exemplos comentados. A seção **Histórias de alunos** aparece sozinha quando existe pelo menos um item, e a numeração das seções se ajusta. Cada item exige `autorizado: true`: confirme a autorização do aluno (pode ser por WhatsApp) antes de publicar nome, foto ou resultado, e nunca publique dados de menores.

### CREF

Em `src/config/site.ts`, preencha `cref.number` e mude `status` para `"aprovado"`. O registro passa a aparecer no hero, no Sobre, no rodapé e nos dados estruturados.

## Identidade visual

O monograma foi vetorizado a partir do arquivo original (PNG 357×293). O nome usa a fonte **Alfa Slab One** (OFL), convertida em curvas. Os arquivos ficam em `src/assets/brand/`.

| Token            | Cor                   | Uso                                                  |
| ---------------- | --------------------- | ---------------------------------------------------- |
| `ink`            | `#0F0F10`             | fundos escuros, texto principal                      |
| `paper`          | `#F5F3EF`             | fundo claro                                          |
| `linen`          | `#E9E5DE`             | fundo claro alternativo                              |
| `brand`          | `#FF0000`             | vermelho exato do logo; destaques sobre fundo escuro |
| `action`         | `#D7080F`             | botões (texto branco com contraste 5,34:1)           |
| `action-deep`    | `#A80610`             | hover e pressionado                                  |
| `stone` / `mist` | `#66625C` / `#A9A6A0` | texto secundário (claro / escuro)                    |

Tipografia: **Archivo** variável (títulos condensados em caixa alta com a classe `display`; texto em largura normal) e **JetBrains Mono** em rótulos (classe `label`). Elemento gráfico: **anilhas crescentes** (`<PlateBar />` e o método), símbolo de progressão tirado do monograma.

Para mudar cores ou fontes, edite `@theme` em `src/app/globals.css` e `src/app/fonts.ts`.

## Testes e qualidade

- **Unitários e de componentes (Vitest + Testing Library), 46 testes:** geração e codificação dos links do WhatsApp, validação do telefone, regras de visibilidade, integridade dos dados (ids únicos, origens de WhatsApp existentes, fotos otimizadas, autorização de depoimentos), JSON-LD sem dados inventados e comportamento dos componentes.
- **Ponta a ponta (Playwright), desktop e celular:** metadados, âncoras, todos os links do WhatsApp, `rel` seguro em links externos, FAQ com mouse e teclado, menu mobile (Esc e foco), botão flutuante, ausência de selos e pendências no build, ausência de rolagem horizontal de 320 a 2560 px, 404, sitemap e robots.
- **Acessibilidade automatizada (axe-core):** regras WCAG 2.2 A/AA na página inicial, na política de privacidade e no menu mobile aberto.

```bash
npm test
npm run build && npx playwright install chromium && npm run test:e2e
```

## Acessibilidade, SEO, desempenho e privacidade

- **Acessibilidade:** HTML semântico, um `h1` por página, link "Pular para o conteúdo", foco visível, alvos de toque de no mínimo 44 px, contrastes AA conferidos, `<details>` e `<dialog>` nativos, avisos "abre em nova aba" para leitores de tela e respeito a `prefers-reduced-motion`.
- **SEO:** título e descrição com a cidade, canonical, Open Graph e Twitter Card com imagem própria, favicon, `sitemap.xml`, `robots.txt` e JSON-LD (`LocalBusiness`, `Person`, `FAQPage`, `WebSite`) com área de atendimento (Pirapozinho, Presidente Prudente e Tarabai), sem endereço de rua, avaliações ou preços.
- **Desempenho:** HTML estático, imagens AVIF/WebP responsivas com largura e altura definidas, foto principal pré-carregada com prioridade e as demais com _lazy loading_, fontes locais com `font-display: swap`. Em uma auditoria Lighthouse local (build servido em `localhost`), as quatro categorias marcaram 100 no celular e no desktop. Os números em produção podem variar; vale rodar o PageSpeed Insights depois de publicar.
- **Segurança e privacidade:** sem formulários, cookies, analytics ou credenciais no código. `public/_headers` define CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` e HSTS. A CSP permite scripts inline porque a exportação estática do Next.js os usa. Há uma política de privacidade alinhada à LGPD.

## Antes de publicar

Rode `npm run check:content` para ver a lista completa. Em resumo:

- [ ] Trocar as 4 fotos provisórias pelas fotos reais (`src/assets/images/`).
- [ ] Preencher o número do CREF.
- [ ] Validar com o Emerson os textos marcados como `revisar`: sobre, princípios, objetivos, serviços, método e FAQ.
- [ ] Atualizar a licenciatura para "Licenciado" depois da formatura.
- [ ] (Opcional) Adicionar depoimentos e resultados autorizados.
- [ ] (Opcional) Preencher `developer` em `src/config/site.ts` para o crédito no rodapé.

## Próximos passos

- Painel administrativo para o Emerson editar depoimentos, resultados e serviços sem mexer no código (Node.js + Express + PostgreSQL, ou os recursos de servidor do próprio Next.js).
- Área do aluno com acompanhamento de evolução.
- Métricas de cliques nos botões do WhatsApp com uma ferramenta sem cookies (ex.: Cloudflare Web Analytics), atualizando a política de privacidade.
- Domínio próprio `.com.br`.

## Créditos e licenças

- Fontes: Archivo e JetBrains Mono (SIL Open Font License; licenças em `src/assets/fonts/`); Alfa Slab One (OFL), usada no logo convertida em curvas.
- Ícones do WhatsApp e do Instagram: [Simple Icons](https://simpleicons.org/) (CC0). Demais ícones desenhados no estilo [Lucide](https://lucide.dev/) (ISC).
- Nome, marca, fotos e textos pertencem a Emerson Personal Trainer e são usados com autorização.
