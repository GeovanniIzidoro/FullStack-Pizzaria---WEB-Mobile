# 🍕 FullStack Pizzaria — Web & Mobile

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![React Native](https://img.shields.io/badge/React_Native-20232A?logo=react&logoColor=61DAFB)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

> Sistema completo de gerenciamento para pizzarias e restaurantes: **API REST**, **painel Web** para administração e **aplicativo Mobile** para os garçons.

<!--
Quando tiver prints/GIFs, coloque os arquivos na pasta /docs e descomente este bloco:

## 📸 Demonstração

| Painel Web | App Mobile |
|:---:|:---:|
| ![Painel Web](docs/web.png) | ![App Mobile](docs/mobile.gif) |
-->

## 📌 Sobre o projeto

O FullStack Pizzaria foi desenvolvido para otimizar o fluxo de atendimento em pizzarias. Com ele, os garçons conseguem abrir mesas, lançar e gerenciar pedidos diretamente pelo smartphone em tempo real, enquanto a equipe acompanha e gerencia os produtos e categorias através do painel.

## 🚀 Funcionalidades

### 📱 Mobile (aplicativo do garçom)
- Autenticação segura de usuários
- Abertura e identificação de mesas
- Listagem dinâmica de categorias e produtos cadastrados
- Controle interativo de quantidade de itens
- Lançamento e remoção de itens na mesa em tempo real
- Avanço e finalização do pedido para a cozinha

### 💻 Web (painel administrativo e cozinha)
- Login e autenticação de administradores
- Cadastro de categorias e de novos produtos (pizzas, bebidas etc.)
- Visualização dos pedidos recebidos
- Atualização do status e do andamento dos pedidos

### 🛠️ Backend (API REST)
- Autenticação via JWT (JSON Web Token)
- Rotas para gerenciamento de categorias, produtos e pedidos
- Acesso ao banco de dados relacional com Prisma ORM
- Upload de imagens de produtos com Cloudinary
- Endpoints documentados em [`backend/endpoints.md`](backend/endpoints.md)

## 🧰 Tecnologias

| Camada | Tecnologias |
|---|---|
| **Backend** | Node.js, TypeScript, Express, Prisma ORM, PostgreSQL, JWT, bcryptjs, Zod, Multer, Cloudinary |
| **Web** | React, Next.js, TypeScript, Tailwind CSS, shadcn/ui |
| **Mobile** | React Native, Expo (Expo Router), TypeScript, Axios, AsyncStorage |

## 🏗️ Arquitetura

```
 App Mobile (Expo) ─┐
                    ├──►  API REST (Node.js + Express + Prisma)  ──►  PostgreSQL
 Painel Web (Next) ─┘
```

## 📦 Estrutura do repositório

```
FullStack-Pizzaria---WEB-Mobile/
├── backend/    # API Node.js + Express + Prisma + TypeScript
├── frontend/   # Painel Web em React / Next.js
└── mobile/     # Aplicativo Mobile em React Native + Expo
```

## 🔧 Como executar

### Pré-requisitos
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) 18 ou superior
- npm ou yarn
- Um banco PostgreSQL acessível
- [Expo Go](https://expo.dev/go) no celular (para testar o mobile)

### 1. Clonar o repositório
```bash
git clone https://github.com/GeovanniIzidoro/FullStack-Pizzaria---WEB-Mobile.git
cd FullStack-Pizzaria---WEB-Mobile
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env      # preencha com os seus valores (veja a tabela abaixo)
npx prisma migrate dev
npm run dev
```

### 3. Painel Web
```bash
cd ../frontend
npm install
```
Crie o arquivo `frontend/.env` com a URL da API (use a porta definida em `PORT` no backend):
```
NEXT_PUBLIC_API_URL=http://localhost:3333
```
```bash
npm run dev
```

### 4. App Mobile
```bash
cd ../mobile
npm install
npx expo start
```
> No celular, use o **IP da sua máquina** (e não `localhost`) como URL da API, no arquivo [`mobile/config/api.config.ts`](mobile/config/api.config.ts).

## 🔐 Variáveis de ambiente (backend)

Crie `backend/.env` a partir de [`backend/.env.example`](backend/.env.example). **Nunca envie o `.env` para o GitHub.**

| Variável | Descrição |
|---|---|
| `PORT` | Porta da API (ex.: 3333) |
| `DATABASE_URL` | String de conexão do PostgreSQL |
| `JWT_SECRET` | Chave secreta usada para assinar os tokens JWT |
| `CLOUDINARY_CLOUD_NAME` | Nome da conta no Cloudinary |
| `CLOUDINARY_API_KEY` | Chave de API do Cloudinary |
| `CLOUDINARY_API_SECRET` | Segredo de API do Cloudinary |

<!--
Quando quiser, descomente e preencha com o que for verdade:

## 🎓 Origem do projeto e minhas contribuições

Projeto desenvolvido a partir do curso "Projeto Completo NodeJS, React, React Native, TypeScript" (Udemy).

O que fiz além do curso / minhas adaptações:
- ...
-->

## 👤 Autor

**Geovanni Izidoro** — Desenvolvedor Full Stack
[LinkedIn](https://www.linkedin.com/in/geovanni-izidoro-494495219/) · [Portfólio](https://geovanniizidoro-portifolio.vercel.app/) · [GitHub](https://github.com/GeovanniIzidoro)
