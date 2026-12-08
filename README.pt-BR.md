[Read in English](README.md)

# Apex Performance

Site comercial premium e responsivo para uma empresa fictícia de estética automotiva, desenvolvido como projeto de portfólio para demonstrar capacidade de entregar uma experiência web completa — da direção visual à implementação.

> **Projeto conceitual:** a Apex Performance, seus contatos, endereço, indicadores e depoimentos são fictícios e existem exclusivamente para demonstração de portfólio.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-configurado-4B32C3?style=flat-square&logo=eslint&logoColor=white)

## Demonstração online

**[Acessar a Apex Performance →](https://apex-performance-ashen.vercel.app/)**

## Interface

[![Hero da Apex Performance em desktop](./docs/screenshots/apex-desktop-hero.png)](https://apex-performance-ashen.vercel.app/)

### Experiência desktop

![Seção de serviços da Apex Performance](./docs/screenshots/apex-desktop-services.png)

![Comparador de resultados antes e depois](./docs/screenshots/apex-desktop-results.png)

### Experiência mobile

<p align="center">
  <img src="./docs/screenshots/apex-mobile-hero.png" alt="Hero responsivo da Apex Performance" width="360">
  <img src="./docs/screenshots/apex-mobile-location.png" alt="Localização da Apex Performance em dispositivo móvel" width="360">
</p>

## Visão do projeto

A proposta foi construir uma presença digital convincente para uma marca automotiva premium, evitando a aparência de template genérico. O resultado combina direção de arte editorial, tipografia de alto impacto, contraste forte e interações discretas para comunicar precisão, tecnologia e exclusividade.

O projeto também foi estruturado como uma base reaproveitável para futuros sites comerciais de clínicas, escritórios, restaurantes, barbearias, academias e outros negócios locais.

## Principais recursos

- Navbar responsiva com menu mobile acessível;
- hero section com direção visual premium e animação de entrada sutil;
- apresentação de serviços e diferenciais;
- comparador interativo de antes e depois;
- processo de atendimento em quatro etapas;
- depoimentos claramente identificados como demonstrativos;
- FAQ acessível utilizando elementos HTML nativos;
- localização demonstrativa com mapa incorporado;
- formulário com validação nativa e prévia local baseada apenas em exemplos;
- botão flutuante de WhatsApp;
- footer completo com navegação e aviso de projeto conceitual;
- metadata, favicon, foco visível e suporte a movimento reduzido;
- layout otimizado para desktop, tablet e mobile.

## Stack

- **Next.js 16** — App Router, otimização de imagens e geração estática;
- **React** — composição da interface e interações isoladas;
- **TypeScript** — segurança de tipos e manutenção do código;
- **Tailwind CSS 4** — sistema visual, responsividade e design tokens;
- **Lucide React** — ícones leves e consistentes;
- **ESLint** — padronização e análise estática.

## Decisões técnicas

### Conteúdo centralizado

Serviços, métricas, diferenciais, processo, depoimentos, FAQ e dados de contato ficam centralizados em `src/config/site.ts`. Isso reduz repetição e facilita adaptar o projeto para outro segmento.

### Componentização por responsabilidade

As seções, componentes de layout, elementos compartilhados e componentes interativos foram separados por função. Componentes client-side são utilizados somente onde existe interação real, como menu mobile, comparador e formulário.

### Formulário sem armazenamento de dados

O formulário aceita apenas exemplos e mostra uma prévia local, sem coletar dados pessoais nem abrir o WhatsApp automaticamente. Um link separado permite abrir o exemplo no WhatsApp, sem destinatário definido. O site não envia mensagens. A localização no mapa é ilustrativa.

### Empresa fictícia e indexação

Como este é um case conceitual, a indexação por mecanismos de busca permanece desativada. Isso evita que a Apex Performance seja interpretada como uma empresa real. Em um projeto comercial verdadeiro, essa configuração seria alterada e complementada com domínio, metadata social e SEO local.

### Acessibilidade

- HTML semântico;
- link para pular diretamente ao conteúdo principal;
- navegação por teclado;
- foco visível;
- textos alternativos nas imagens;
- labels associados aos campos;
- mensagens dinâmicas anunciadas por `aria-live`;
- suporte a `prefers-reduced-motion`;
- controles do comparador acessíveis por teclado.

## Estrutura

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── brand/
│   ├── forms/
│   ├── layout/
│   ├── sections/
│   └── shared/
└── config/
    └── site.ts
```

## Executando localmente

### Requisitos

- Node.js 24 LTS (utilizado no CI);
- npm.

### Instalação

```bash
git clone https://github.com/DevKaz-source/apex-performance.git
cd apex-performance
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run start
```

## Validação

O projeto foi validado com:

- ESLint sem erros;
- verificação de TypeScript concluída;
- build de produção concluído;
- página principal prerenderizada como conteúdo estático;
- testes manuais das interações em desktop e mobile.

## Status

MVP visual, funcional e publicado.

Próximas entregas:

- auditoria de performance e acessibilidade;
- criação da imagem de social preview do GitHub;
- preparação da descrição comercial do projeto.

## Autor

Desenvolvido por [DevKaz-source](https://github.com/DevKaz-source) como projeto de portfólio profissional.

## Validação automatizada

Execute `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build`,
`npx playwright install chromium` e `npm run test:e2e`. Os testes em Chromium cobrem foco e teclado,
toque em tela pequena, a prévia do formulário e os avisos de ficção sem chamar serviços externos.

[Resultados da validação técnica](docs/validacao-tecnica.md)
