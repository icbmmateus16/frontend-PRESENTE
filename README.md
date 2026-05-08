# PRESENTE! - Prevenção de Evasão Escolar

<p align="center">
  <strong>Frontend de uma plataforma educacional para antecipar risco de evasão, organizar prioridades da coordenação e apoiar intervenções com dados.</strong>
</p>

<p align="center">
  <img alt="React" src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=111111" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=111111" />
</p>

## Visão Geral

O **PRESENTE!** é uma interface web para acompanhamento de estudantes com sinais de risco de evasão escolar. A aplicação combina dashboard executivo, filtros por turma/risco, cards de indicadores, fila de ação da coordenação, alertas e módulos administrativos em uma experiência responsiva para desktop e mobile.

O projeto está em modo demonstrativo, usando dados fictícios para simular alunos, turmas, alertas, inadimplência, frequência e recomendações de intervenção.

## Prints do sistema

### Landing page

<p align="center">
  <img src="docs/screenshots/landing.png" alt="Landing page do PRESENTE" width="100%" />
</p>

### Dashboard executivo

<p align="center">
  <img src="docs/screenshots/dashboard.png" alt="Dashboard executivo do PRESENTE" width="100%" />
</p>

### Experiência Mobile

<p align="center">
  <img src="docs/screenshots/mobile-dashboard.png" alt="Dashboard do PRESENTE em tela mobile" width="320" />
</p>

## Principais recursos

- Landing page institucional com apresentação do problema, solução, IA e impacto.
- Dashboard executivo com KPIs de monitoramento, risco, inadimplência e frequência crítica.
- Fila de prioridades com score, motivos de risco e ação recomendada.
- Navegação lateral fixa no desktop e menu em drawer no mobile.
- Modo claro/escuro com persistência de tema.
- Busca global por aluno ou turma.
- Módulos para alunos, turmas, dados, risco, intervenções, comunicações, relatórios, configurações, auditoria e ajuda.
- Layout responsivo para desktop, tablet e celular.

## Stack

- **React 18** para a interface.
- **TypeScript** para tipagem.
- **Vite** para desenvolvimento e build.
- **Tailwind CSS** para estilos.
- **shadcn/ui + Radix UI** para componentes acessíveis.
- **Recharts** para gráficos.
- **Framer Motion** para animações.
- **TanStack Query** para estrutura de estado assíncrono.

## Como rodar localmente

Requisitos:

- Node.js 18 ou superior.
- npm instalado.

Instale as dependências:

```bash
npm install
```

Rode em modo desenvolvimento:

```bash
npm run dev
```

Abra no navegador:

```text
http://localhost:5173
```

Gerar build de produção:

```bash
npm run build
```

Visualizar o build localmente:

```bash
npm run preview
```

## Scripts Disponíveis

```bash
npm run dev       # inicia o servidor local
npm run build     # gera a pasta dist
npm run preview   # serve o build de produção
npm run lint      # executa o ESLint
npm run test      # executa os testes com Vitest
```

## Estrutura principal

```text
src/
  components/      componentes compartilhados, layout e UI
  contexts/        contexto de dados demo e tema operacional
  data/            massa de dados fictícia
  hooks/           hooks utilitários
  pages/           landing, dashboard e páginas internas
  lib/             funções auxiliares
docs/
  screenshots/     imagens usadas neste README
```

## Subindo para o GitHub

Este repositório foi pensado para o GitHub:

```bash
git init
git add .
git commit -m "feat: publica frontend inicial"
git branch -M main
git remote add origin https://github.com/icbmmateus16/frontend-PRESENTE.git
git push -u origin main
```

Se o remote já existir, use:

```bash
git remote set-url origin https://github.com/icbmmateus16/frontend-PRESENTE.git
git push -u origin main
```

Observação: a pasta `dist/` é gerada pelo build e fica fora do Git por padrão. Para deploy, o ideal é conectar o repositório em uma plataforma como Netlify ou Vercel e usar `npm run build`.

## Deploy sugerido

Configuração comum para Netlify/Vercel:

- Build command: `npm run build`
- Publish directory: `dist`
- Node version: `18` ou superior

## Status

Frontend em evolução, com foco em qualidade visual, responsividade e experiência de uso para equipes escolares.
