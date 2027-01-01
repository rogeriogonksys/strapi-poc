# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
npm run develop
# or
yarn develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
npm run start
# or
yarn start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
npm run build
# or
yarn build
```

## ⚙️ Deployment

Strapi gives you many possible deployment options for your project including [Strapi Cloud](https://cloud.strapi.io). Browse the [deployment section of the documentation](https://docs.strapi.io/dev-docs/deployment) to find the best solution for your use case.

```
yarn strapi deploy
```

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

## 🌍 Localização PT/EN

- Os content types públicos (`homepage`, `services`, `careers`, `articles`, `solutions`, `partners`) estão com i18n habilitado.
- Nos content types públicos, os campos de conteúdo estão configurados como `localized` por campo para permitir PT/EN independentes.
- No bootstrap, o backend garante os locales `pt` e `en`.
- O frontend consulta o Strapi com `locale=pt|en`.

## 🎨 Branding do Admin

- O painel `/admin` está personalizado para gerir os dois sites (`GONKSYS & Up Motion CMS`).
- Ícone/logo do admin em `src/admin/extensions/gonksys-icon.png`.
- Configuração de tema e identidade em `src/admin/app.tsx`.
- Plugin Strapi Cloud desativado em `config/plugins.ts`.

## 🌐 Arquitetura Multi-Site (GONKSYS + Up Motion)

Este backoffice Strapi suporta simultaneamente o site **GONKSYS** e o segundo site **Up Motion (`https://upmotion.pt/`)**, com isolamento total de schemas e endpoints para garantir compatibilidade total com o frontend GONKSYS existente.

### Endpoints Públicos — Up Motion (`locale=pt|en`)

- **Single Types**
  - `GET /api/upmotion-homepage?populate=*&locale=pt` — Homepage (Hero, Transformação Digital, títulos das secções)
  - `GET /api/upmotion-about?populate=*&locale=pt` — Página Sobre Nós e setores de atuação
  - `GET /api/upmotion-site-setting?populate=*&locale=pt` — Branding, menus, contactos (`+351 919 998 700`, `geral@upmotion.pt`), LinkedIn e rodapé
- **Collection Types**
  - `GET /api/upmotion-services?populate=*&sort=priority:asc&locale=pt` — Áreas de atuação ("O que fazemos": IoT, Big Data / Analytics, Mobilidade, Sistemas de Segurança Eletrónica)
  - `GET /api/upmotion-projects?populate=*&sort=priority:asc&locale=pt` — Projetos I&DT (A-MoVeR, Continental)
  - `GET /api/upmotion-posts?populate=*&sort=publishedDate:desc&locale=pt` — Blog e Notícias
  - `GET /api/upmotion-careers?sort=priority:asc&locale=pt` — Vagas de carreiras
  - `GET /api/upmotion-pages?populate=*&sort=priority:asc&locale=pt` — Páginas institucionais e legais (Transformação Digital, Política de Privacidade, Cookie Notice)
  - `POST /api/upmotion-contacts` — Submissão de contactos e candidaturas

### Seed Inicial Idempotente

- Os conteúdos iniciais extraídos de `upmotion.pt` vivem em `src/seed/upmotion-data.json` e são carregados automaticamente no `bootstrap` (`src/seed/upmotion.ts`) apenas quando cada content type ainda está vazio, preservando sempre alterações feitas manualmente no painel `/admin`.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>
